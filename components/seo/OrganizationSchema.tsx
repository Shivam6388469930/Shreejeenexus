
export default function OrganizationSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "AG Innovations",
        url: "https://aginnovations.online",
        logo: "https://aginnovations.online/logo.png",
        description:
            "Website development, mobile app development and custom software solutions.",
        email: "info@aginnovations.online",
        sameAs: [
            // Add your official social media URLs here
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
        />
    );
}
