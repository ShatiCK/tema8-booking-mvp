import { useEffect, useState } from 'react';
import { DoorOpen, Laptop, MonitorUp, PackageCheck, Video } from 'lucide-react';
import { createResource as createResourceRequest, getResources } from '../api/resourcesApi';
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

function mapResource(resource) {
  return {
    ...resource,
    equipment: Array.isArray(resource.equipment) ? resource.equipment : [],
    accent: resource.accent ?? '#64748b',
    icon: getResourceIcon(resource),
  };
}

export default function useResources() {
  const [resources, setResources] = useState(mockResources);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadResources() {
      const { data, error: resourcesError } = await getResources();

      if (!active) {
        return;
      }

      if (resourcesError || !data?.length) {
        setResources(mockResources);
        setError(resourcesError?.message ?? '');
      } else {
        setResources(data.map(mapResource));
        setError('');
      }

      setLoading(false);
    }

    loadResources();

    return () => {
      active = false;
    };
  }, []);

  async function addResource(resource) {
    const { data, error: createError } = await createResourceRequest(resource);

    if (createError) {
      return { data: null, error: createError };
    }

    const createdResource = mapResource(data);
    setResources((current) => [...current, createdResource].sort((a, b) => a.name.localeCompare(b.name)));
    setError('');

    return { data: createdResource, error: null };
  }

  return {
    resources,
    loading,
    error,
    addResource,
  };
}
