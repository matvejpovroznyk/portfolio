import { useEffect, useState } from "react";
import { supabase } from "../../../utils/supabase";

import "./Hero.css";

const Hero = function () {
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    async function getProfile() {
      const { data, error } = await supabase
        .from("profile")
        .select("avatar_url")
        .single();

      if (error) {
        console.error("Failed to load profile:", error);
      } else {
        setAvatarUrl(data.avatar_url);
      }

      setLoading(false);
    }

    getProfile();
  }, []);

  return (
    <section className="container hero" id="hero">
      <div className="hero__photo-placeholder">
        {!loading && avatarUrl && !photoError ? (
          <img
            src={avatarUrl}
            alt="Matvej Povroznyk"
            onError={() => setPhotoError(true)}
          />
        ) : (
          <p>Photo</p>
        )}
      </div>

      <hgroup>
        <p className="hero__pre-title">Hi, I'm</p>
        <h1 className="hero__title">Matvej Povroznyk</h1>
        <p className="hero__subtitle">Frontend Developer</p>
        <p className="hero__desc">
          I build clean, user-friendly interfaces. Here you’ll find my projects,
          skills and ways to get in touch.
        </p>
      </hgroup>

      <div className="hero__buttons">
        <button className="hero__view-projects-btn">View Projects</button>
        <button className="hero__contact-btn">Contact me</button>
      </div>
    </section>
  );
};

export default Hero;
