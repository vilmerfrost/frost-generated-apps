"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function OrganizationDetail() {
  const [organization, setOrganization] = useState(null);
  const { id } = useParams();
  const router = useRouter();

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const response = await fetch(`/api/organization/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setOrganization(data);
      } catch (error) {
        console.error('Failed to fetch organization:', error);
      }
    };

    fetchOrganization();
  }, [id]);

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/organization/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      router.push('/organization');
    } catch (error) {
      console.error('Failed to delete organization:', error);
    }
  };

  if (!organization) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Organization Details</h1>
      <p>Name: {organization.name}</p>
      <p>ID: {organization.id}</p>
      <Link href={`/organization/${id}/edit`} className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2">Edit</Link>
      <button onClick={handleDelete} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Delete</button>
    </div>
  );
}