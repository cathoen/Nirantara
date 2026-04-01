import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import ContactSection from '../features/tentang-kami/ContactSection';

export default function ContactPage() {
    return (
        <div className="bg-background font-sans overflow-x-hidden">
            <Navbar forceBackground />
            <div className="pt-32">
                <ContactSection />
            </div>
            <Footer />
        </div>
    );
}
