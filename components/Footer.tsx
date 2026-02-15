import Container from "./Container";

const Footer = () => {
    return (
        <footer className="relative border-t border-white/5 py-8 overflow-hidden">
            {/* Subtle gradient line on top */}
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-electric/50 to-transparent" />

            <Container>
                <div className="text-center text-gray-400 text-sm">
                    <p>© 2025 Inverters & UPS Nigeria. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;