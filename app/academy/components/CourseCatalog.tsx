"use client";

import { useMemo, useState } from 'react';
import type { Course, Category } from '../data/sampleData';
import CourseCard from './CourseCard';

export default function CourseCatalog({ courses, categories }: { courses: Course[]; categories: Category[] }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = [course.title, course.description, course.category]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [courses, search, selectedCategory]);

  return (
    <section className="space-y-8">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-center">
        <div className="relative">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses..."
            className="form-field w-full"
          />
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`chip ${selectedCategory === 'All' ? 'chip-active' : ''}`}
          >
            All
          </button>
          {categories.slice(0, 6).map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.name)}
              className={`chip ${selectedCategory === category.name ? 'chip-active' : ''}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>

      {filteredCourses.length === 0 ? (
        <div className="card text-center text-slate-200">No courses match your search. Try a different keyword or category.</div>
      ) : null}
    </section>
  );
}
