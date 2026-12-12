'use client';

import { useRef } from 'react';
import SectionHead from '@/components/sections/SectionHead';
import { activityTiles } from '../data/activityTiles';
import { useActivityGrid } from '../hooks/useActivityGrid';
import ActivityTile from './ActivityTile';
import '../activities.module.css';

export default function ActivitiesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  useActivityGrid(gridRef);

  return (
    <section className="activities" id="activities">
      <SectionHead title="What we do" />
      <div className="activity-grid" ref={gridRef}>
        {activityTiles.map((item) => (
          <ActivityTile key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
