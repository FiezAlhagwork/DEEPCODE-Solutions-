import { useTranslations } from "next-intl";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={styles.section}
    >
      <h2 id="contact-heading" className={styles.title}>
        {t.rich("title", { hl: (chunks) => <em>{chunks}</em> })}
      </h2>
      <ContactForm />
    </section>
  );
}
