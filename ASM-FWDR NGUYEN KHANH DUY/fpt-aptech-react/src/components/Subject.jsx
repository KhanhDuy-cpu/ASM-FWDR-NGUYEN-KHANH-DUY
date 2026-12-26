import React from 'react';
import subjectsData from '../data/subjects.json';

function SubjectItem({ subject }) {
  return (
    <div className="subject-item" title={subject.name}>
      <div className="subject-icon-wrap">
        <img
          src={subject.image}
          alt={subject.name}
          className="subject-icon"
          loading="lazy"
        />
      </div>
      <span className="subject-label">{subject.name}</span>
    </div>
  );
}

function SubjectSection() {
  return (
    <section id="products" className="section subjects-section">
      <h2 className="section-heading">WHAT IS THE COURSE PROGRAM?</h2>
      <div className="subjects-row">
        {subjectsData.map((subject) => (
          <SubjectItem key={subject.id} subject={subject} />
        ))}
      </div>
      <p className="program-summary">
        With a program design that includes 04 semesters with many important technologies such as
        ReactJS, PHP, Python, .NET Core, Spring boot brings learners to the world of programming
        quickly, most effectively. After graduation, students are confident in front of employers
        with 4 project semesters with quality, practical products, students will definitely score
        points.
      </p>
    </section>
  );
}

export default SubjectSection;
export { SubjectItem };
