import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { profile } from "../../data/profile";
import { useTranslation } from "../../i18n/LanguageContext";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";

export function Header() {
	const { navLinks, t } = useTranslation();
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const { scrollY } = useScroll();

	useMotionValueEvent(scrollY, "change", latest => {
		setScrolled(latest > 40);
	});

	const handleNavClick = (id: string) => {
		setMenuOpen(false);
		document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<motion.header
			className={`header ${scrolled ? "header--scrolled" : ""}`}
			initial={{ y: -80, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="header__inner">
				<a href="#" className="header__logo" onClick={e => e.preventDefault()}>
					<img
						src={profile.avatar}
						alt={profile.name}
						className="header__logo-image"
					/>
					<span className="header__logo-text">#dob</span>
				</a>

				<nav className={`header__nav ${menuOpen ? "header__nav--open" : ""}`}>
					{navLinks.map((link, i) => (
						<motion.button
							key={link.id}
							type="button"
							className="header__link"
							onClick={() => handleNavClick(link.id)}
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 + i * 0.08 }}
							whileHover={{ color: "var(--text-primary)" }}
						>
							{link.label}
						</motion.button>
					))}
				</nav>

				<LanguageSwitcher />

				<motion.a
					href={profile.github}
					target="_blank"
					rel="noopener noreferrer"
					className="header__cta"
					whileHover={{ scale: 1.04 }}
					whileTap={{ scale: 0.97 }}
				>
					GitHub
				</motion.a>

				<button
					type="button"
					className={`header__burger ${menuOpen ? "header__burger--open" : ""}`}
					aria-label={t.nav.menu}
					aria-expanded={menuOpen}
					onClick={() => setMenuOpen(prev => !prev)}
				>
					<span />
					<span />
				</button>
			</div>
		</motion.header>
	);
}
