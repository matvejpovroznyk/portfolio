import { useEffect, useState } from "react";
import { supabase } from "../../../utils/supabase";

import './Skills.css'

const Skills = function () {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getSkills() {
      const { data, error } = await supabase.from("skills").select("*");
      if (error) {
        console.error(error);
      } else {
        setSkills(data);
      }
      setLoading(false);
    }

    getSkills();

    const channel = supabase
      .channel("skills-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "skills",
        },
        () => {
          getSkills();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  return (
    <section className="container skills" id="skills">
      <hgroup>
        <p className="skills__pretitle">03</p>
      <h2 className="skills__title">Skills</h2>
      </hgroup>
      <div className={`skills__loading ${!loading ? "is-hidden" : ""}`}>
        <div className="loader"></div>
        <p>Loading skills...</p>
      </div>
      <div className={`skills__empty ${loading || skills.length > 0 ? "is-hidden" : ""}`}>
        <p>No skills yet</p>
        <p>Skills will appear here once they are added.</p>
      </div>
      <ul className="skills__list">
        {skills.map(skill => {
          return (
            <li className={`skill skill--${skill.id} skill--${skill.status ? "available" : "coming-soon"}`} key={skill.id}>
              <p className="skill__name">{skill.skill} {skill.status ? "" : "— coming soon"}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
};

export default Skills;
