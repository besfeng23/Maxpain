export function ContactMap() {
    return (
        <section id="map" className="py-24 bg-background">
            <div className="container">
                 <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-black">Locate Command Center</h2>
                </div>
                <div className="aspect-video w-full rounded-lg overflow-hidden border border-border/50 shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.023240801124!2d120.98595997593678!3d14.483168279435165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397ce85a953930b%3A0x89255a82449a5840!2sD'VIRTHUS%20SECURITY%20%26%20INVESTIGATION%20AGENCY%20INC.!5e0!3m2!1sen!2sph!4v1721307616147!5m2!1sen!2sph"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.9)' }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
