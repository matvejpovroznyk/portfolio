import { useEffect, useState } from "react";
import { supabase } from "../../../utils/supabase";

import "./Contacts.css";

const Contacts = function () {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function getContacts() {
      const { data, error } = await supabase.from("contacts").select("*");

      if (error) {
        console.error(error);
      } else {
        setContacts(data);
      }
      setLoading(false);
    }

    getContacts();

    const channel = supabase
      .channel("contacts-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "contacts" },
        () => {
          getContacts();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <section className="container contacts" id="contacts">
      <hgroup>
        <p className="contacts__pretitle">05</p>
        <h2 className="contacts__title">Contacts</h2>
      </hgroup>
      <p className="contacts__subtitle">
        Have an idea or an offer? Write to me — I’ll reply as soon as I can.
      </p>
      <div className={`contacts__loading ${!loading ? "is-hidden" : ""}`}>
        <div className="loader"></div>
        <p>Loading contacts...</p>
      </div>
      <div
        className={`contacts__empty `}
      >
        <p>No contacts yet</p>
        <p>Contact details will appear here once they are added.</p>
      </div>
      <ul className="contacts__list">
        {contacts.map((contact) => {
          return (
            <li
              className={`contacts__item contact contact--${contact.type}`}
              key={contact.id}
            >
              <div className="contact__text">
                <p className="contact__type">{contact.type}</p>
                <p className="contact__contact">{contact.contact}</p>
              </div>
              <a href={contact.link} className="contact__link">
                ↗
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Contacts;
