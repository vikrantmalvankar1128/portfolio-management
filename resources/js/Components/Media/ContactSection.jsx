export default function ContactSection({ contact }) {
    return (
        <section
            id="contact"
            className="mt-20 scroll-mt-24 border-t border-stone-200 pt-16"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-semibold tracking-tight text-stone-900">
                        Contact
                    </h2>
                    <p className="mt-3 text-stone-600">
                        {contact.intro}
                    </p>
                </div>

                <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                            Email
                        </h3>
                        <a
                            href={`mailto:${contact.email}`}
                            className="mt-2 block text-lg text-stone-900 transition hover:text-stone-600"
                        >
                            {contact.email}
                        </a>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                            Phone
                        </h3>
                        <a
                            href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                            className="mt-2 block text-lg text-stone-900 transition hover:text-stone-600"
                        >
                            {contact.phone}
                        </a>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                            Location
                        </h3>
                        <p className="mt-2 text-lg text-stone-900">
                            {contact.location}
                        </p>
                    </div>
                </div>

                {(contact.instagram || contact.linkedin) && (
                    <div className="mt-10 flex flex-wrap gap-4 text-sm">
                        {contact.instagram && (
                            <a
                                href={contact.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="text-stone-600 underline underline-offset-4 transition hover:text-stone-900"
                            >
                                Instagram
                            </a>
                        )}
                        {contact.linkedin && (
                            <a
                                href={contact.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="text-stone-600 underline underline-offset-4 transition hover:text-stone-900"
                            >
                                LinkedIn
                            </a>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
