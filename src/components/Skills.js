import React from 'react';

function Skills() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Amazon VA', 'Leadership'];

  return (
    <section className="section">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((skill, index) => <li key={index}>{skill}</li>)}
      </ul>
    </section>
  );
}

export default Skills;
