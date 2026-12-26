import { useEffect, useState } from "react";
import { supabase } from "../../../utils/supabase";

import './Projects.css'

const Projects = function () {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProjects() {
      const { data, error } = await supabase.from("projects").select("*");

      if (error) {
        console.error(error);
      } else {
        setProjects(data);
      }
      setLoading(false);
    }

    getProjects();

    const channel = supabase
      .channel("projects-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "projects",
        },
        () => {
          getProjects();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  return (
    <section className="container projects" id="projects">
      <hgroup>
        <p className="projects__pretitle">02</p>
      <h2 className="projects__title">Projects</h2>
      </hgroup>
      <div className={`projects__loading ${!loading ? "is-hidden" : ""}`}>
        <div className="loader"></div>
        <p>Loading projects...</p>
      </div>
      <div
        className={`projects__empty ${loading || projects.length > 0 ? "is-hidden" : ""}`}
      >
        <p>No projects yet</p>
        <p>New projects will appear here once they are added.</p>
      </div>
      <ul className="projects__list">
        {projects.map((project) => {
          return (
            <li className={"project project--" + project.id} key={project.id}>
              <div className="project__preview">
                <p>Project preview</p>
              </div>
              <hgroup>
                <h3 className="project__name">{project.name}</h3>
              <p className="project__desc">{project.description}</p>
              </hgroup>
              <ul className="project__techs">
                {project.technologies.map((tech) => (
                  <li className="project__tech" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>
              <button className="project__btn">Details -&gt;</button>
            </li>
          );
        })}
      </ul>
      <a href="#" className="projects__view-all-projects">
        View All Projects -&gt;
      </a>
    </section>
  );
};

export default Projects;
