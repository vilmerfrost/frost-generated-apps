"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function OrganizationList() {
  const [organizations, setOrganizations] = useState([]);

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await fetch('/api/organization');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setOrganizations(data);
      } catch (error) {
        console.error('Failed to fetch organizations:', error);
      }
    };

    fetchOrganizations();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Organizations</h1>
      <Link href="/organization/create" className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4">Create New Organization</Link>
      <ul>
        {organizations.map((org) => (
          <li key={org.id} className="mb-2">
            <Link href={`/organization/${org.id}`} className="text-blue-500 hover:text-blue-700">{org.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}