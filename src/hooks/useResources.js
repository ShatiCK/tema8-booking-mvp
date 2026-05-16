import { useCallback, useEffect, useState } from 'react';
import { DoorOpen, Laptop, MonitorUp, PackageCheck, Video } from 'lucide-react';
import { createResource as createResourceRequest, getResources, updateResource } from '../api/resourcesApi';
import { resources as mockResources } from '../data/mockData';

function getResourceIcon(resource) {
  if (resource.type === 'Кабинет') {
    return DoorOpen;
  }

  if (resource.type === 'Комната') {
    return resource.name === 'Аудио лаборатория' ? MonitorUp : Video;
  }

  if (resource.type === 'Оборудование') {
    return resource.name === 'Комплект ноутбуков' ? Laptop : PackageCheck;
  }

  return PackageCheck;
}

function getMockResourceByName(resource) {
  return mockResources.find((mockResource) => mockResource.name === resource.name);
}

function mapResource(resource) {
  const mockResource = getMockResourceByName(resource);

  return {
    ...resource,
    legacyId: mockResource?.id,
    equipment: Array.isArray(resource.equipment) ? resource.equipment : [],
    accent: resource.accent ?? mockResource?.accent ?? '#64748b',
    icon: mockResource?.icon ?? getResourceIcon(resource),
    id: resource.id,
  };
}

export default function useResources() {
  const [resources, setResources] = useState(mockResources);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refreshResources = useCallback(async () => {
    setLoading(true);

    const { data, error: resourcesError } = await getResources({ includeInactive: true });

    if (resourcesError || !data?.length) {
      setResources(mockResources);
      setError(resourcesError?.message ?? '');
      setLoading(false);
      return { data: mockResources, error: resourcesError ?? null };
    }

    const mappedResources = data.map(mapResource);
    setResources(mappedResources);
    setError('');
    setLoading(false);

    return { data: mappedResources, error: null };
  }, []);

  useEffect(() => {
    refreshResources();
  }, [refreshResources]);

  async function addResource(resource) {
    const { data, error: createError } = await createResourceRequest(resource);

    if (createError) {
      return { data: null, error: createError };
    }

    const createdResource = mapResource(data);
    await refreshResources();
    setError('');

    return { data: createdResource, error: null };
  }

  async function toggleResourceStatus(resourceId, isActive) {
    const { data, error: updateError } = await updateResource(resourceId, { is_active: isActive });

    if (updateError) {
      return { data: null, error: updateError };
    }

    const updatedResource = mapResource(data);
    await refreshResources();
    setError('');

    return { data: updatedResource, error: null };
  }

  return {
    resources,
    loading,
    error,
    refreshResources,
    addResource,
    toggleResourceStatus,
  };
}
