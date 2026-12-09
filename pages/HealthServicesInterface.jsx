import { Canvas } from '@react-three/fiber'
import { Float, Sparkles, OrbitControls } from '@react-three/drei'
import { motion } from 'motion/react'
import { useMemo } from 'react'
import * as THREE from 'three'
import '../styles/health-services.css'

// Create a 3D heart using Three.js geometry
function EmeraldCore() {
  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape()

    // Create a heart outline
    shape.moveTo(0, -1.5)
    shape.bezierCurveTo(-0.4, -1.1, -2.1, 0.1, -2.0, 1.2)
    shape.bezierCurveTo(-1.9, 2.5, -0.2, 2.5, 0, 1.25)
    shape.bezierCurveTo(0.2, 2.5, 1.9, 2.5, 2.0, 1.2)
    shape.bezierCurveTo(2.1, 0.1, 0.4, -1.1, 0, -1.5)

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.65,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.16,
      bevelThickness: 0.18,
      curveSegments: 32,
    })
  }, [])

  return (
    <group>
      <Float
        speed={1.5}
        rotationIntensity={0.12}
        floatIntensity={0.35}
      >
        <mesh
          geometry={heartGeometry}
          scale={0.8}
          position={[0, 0, 0]}
          castShadow
        >
          <meshPhysicalMaterial
            color="#008f62"
            metalness={0.65}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>
      </Float>

      <Sparkles
        count={100}
        scale={5}
        size={3}
        speed={0.4}
        color="#10e6a0"
      />
    </group>
  )
}

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[3, 4, 5]}
        intensity={3}
        color="#ffffff"
      />

      <pointLight
        position={[-3, -2, 3]}
        intensity={35}
        color="#00ffad"
      />

      <pointLight
        position={[3, 2, -2]}
        intensity={15}
        color="#047857"
      />

      <EmeraldCore />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={true}
        autoRotateSpeed={0.8}
        rotateSpeed={0.8}
        enableDamping={true}
        dampingFactor={0.06}
      />
    </Canvas>
  )
}

const services = [
  {
    number: '01',
    icon: '✚',
    title: 'Healthcare & Appointments',
    description:
      'Explore hospitals, clinics and doctors. Find specialists and discover available appointment slots.',
    link: 'Explore healthcare',
    href: '#healthcare',
  },
  {
    number: '02',
    icon: '♡',
    title: 'Medical Assistance',
    description:
      'Connect people requesting blood, medicines and essential medical assistance with registered providers.',
    link: 'Request assistance',
    href: '#assistance',
  },
  {
    number: '03',
    icon: '✧',
    title: 'Community Support',
    description:
      'Bring volunteers together to help with transportation, medical supplies and elderly care.',
    link: 'Join the community',
    href: '#community',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 45, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

function HealthServicesInterface() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">✚</span>
          DOOMSDAY<span className="brand-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">Our mission</a>
        </div>

        <a href="#services" className="nav-button">
          Get started <span>↗</span>
        </a>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.16 },
            },
          }}
        >
          <motion.div className="eyebrow" variants={reveal}>
            <span className="status-dot" />
            HEALTHCARE · HUMAN WELFARE
          </motion.div>

          <motion.h1 variants={reveal}>
            Care that
            <br />
            <span>connects.</span>
            <br />
            Hope that grows.
          </motion.h1>

          <motion.p variants={reveal}>
            One connected platform for healthcare services,
            medical assistance and community support.
            Because no one should have to face a healthcare
            challenge alone.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <a href="#services" className="primary-button">
              Explore platform <span>↗</span>
            </a>

            <a href="#about" className="secondary-button">
              Discover our mission
            </a>
          </motion.div>

          <motion.div className="hero-note" variants={reveal}>
            <span>✳</span>
            Technology with a human purpose.
          </motion.div>
        </motion.div>

        {/* 3D HEART */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.75, filter: 'blur(20px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          <div className="visual-label label-top">
            <span className="status-dot" />
            SYSTEM ACTIVE
          </div>

          <div className="heart-canvas">
            <HeroScene />
          </div>

          <div className="visual-label label-bottom">
            <span>✚</span> HUMANITY × TECHNOLOGY
          </div>

          <motion.div
            className="floating-card appointment-card"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="card-symbol">♡</span>
            <div>
              <strong>Care without limits</strong>
              <small>Connected for everyone</small>
            </div>
          </motion.div>

          <motion.div
            className="floating-card health-card"
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="mini-pulse">✚</span>
            <div>
              <strong>One connected network</strong>
              <small>Healthcare · Assistance · Community</small>
            </div>
          </motion.div>
        </motion.div>

        <a className="scroll-indicator" href="#services">
          SCROLL TO DISCOVER <span>↓</span>
        </a>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">
        <motion.div
          className="intro-left"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="eyebrow">A DIFFERENT KIND OF CARE</span>
          <h2>
            Healthcare is not just about hospitals.
            <br />
            <span>It's about people.</span>
          </h2>
        </motion.div>

        <motion.div
          className="intro-right"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p>
            Finding the right doctor, arranging medical
            assistance or receiving help from a volunteer
            should not feel complicated.
          </p>
          <p>
            DOOMSDAY brings these journeys together in
            one accessible, connected experience.
          </p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <motion.div
          className="section-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <span className="eyebrow">OUR ECOSYSTEM / 03 PILLARS</span>
            <h2>
              One platform.
              <br />
              <span>Three ways to care.</span>
            </h2>
          </div>

          <p>
            Bringing healthcare access, medical assistance
            and community support together.
          </p>
        </motion.div>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 55, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: index * 0.15 }}
              whileHover={{ y: -9, scale: 1.015 }}
            >
              <div className="service-top">
                <span>{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <a href={service.href} className="service-link">
                {service.link} <span>↗</span>
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      {/* HEALTHCARE SECTION */}
      <section className="detail-section" id="healthcare">
        <motion.div
          className="detail-text"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="eyebrow">01 / MEDICAL NETWORK</span>
          <h2>
            Find the care
            <br />
            <span>you need.</span>
          </h2>
          <p>
            Explore hospitals, clinics and doctors.
            Search by specialization and location,
            discover available appointments and
            follow your booking status.
          </p>
          <a href="#services" className="outline-button">
            Explore services ↗
          </a>
        </motion.div>

        <motion.div
          className="info-panel"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="panel-top">
            <span>MEDICAL NETWORK</span>
            <span className="live-indicator">● DEMO PREVIEW</span>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">✚</span>
            <div>
              <strong>Healthcare services</strong>
              <small>Hospitals · Clinics · Specialists</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">◷</span>
            <div>
              <strong>Appointment scheduling</strong>
              <small>Choose available time slots</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">✓</span>
            <div>
              <strong>Booking confirmation</strong>
              <small>Track your appointment status</small>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MEDICAL ASSISTANCE */}
      <section className="detail-section reverse" id="assistance">
        <motion.div
          className="detail-text"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="eyebrow">02 / RESOURCE EXCHANGE</span>
          <h2>
            Help when
            <br />
            <span>it matters.</span>
          </h2>
          <p>
            Submit requests for blood, medicines and
            other essential assistance. Find registered
            donors and providers through sample records
            and location-based filters.
          </p>
          <a href="#services" className="outline-button">
            Request assistance ↗
          </a>
        </motion.div>

        <motion.div
          className="info-panel"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="panel-top">
            <span>ASSISTANCE CENTRE</span>
            <span className="live-indicator">● DEMO PREVIEW</span>
          </div>
          <div className="blood-highlight">
            <span>♡</span>
            <div>
              <strong>Medical assistance</strong>
              <small>Blood · Medicines · Essential needs</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">⌕</span>
            <div>
              <strong>Find matching providers</strong>
              <small>Filter by blood group and location</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">↗</span>
            <div>
              <strong>Request progress</strong>
              <small>View pending and updated requests</small>
            </div>
          </div>
        </motion.div>
      </section>

      {/* COMMUNITY */}
      <section className="detail-section" id="community">
        <motion.div
          className="detail-text"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="eyebrow">03 / HUMAN CONNECTION</span>
          <h2>
            Stronger
            <br />
            <span>together.</span>
          </h2>
          <p>
            Connect people who need practical help with
            volunteers who can provide transportation,
            medical supplies and elderly care.
          </p>
          <a href="#services" className="outline-button">
            Join the community ↗
          </a>
        </motion.div>

        <motion.div
          className="info-panel"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="panel-top">
            <span>COMMUNITY NETWORK</span>
            <span className="live-indicator">● DEMO PREVIEW</span>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">♧</span>
            <div>
              <strong>Volunteer assistance</strong>
              <small>People ready to contribute</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">⌖</span>
            <div>
              <strong>Practical support</strong>
              <small>Transport · Supplies · Elderly care</small>
            </div>
          </div>
          <div className="panel-stat">
            <span className="panel-icon">✓</span>
            <div>
              <strong>Task progress</strong>
              <small>Accepted · Active · Completed</small>
            </div>
          </div>
        </motion.div>
      </section>

      {/* MISSION */}
      <section className="mission-section" id="about">
        <div className="mission-glow" />

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="eyebrow">THE DOOMSDAY MISSION</span>
          <h2>
            A healthier world
            <br />
            starts with <span>connection.</span>
          </h2>
          <p>
            We believe technology should bring people
            closer to the help they need, when they need it.
          </p>
          <a href="#home" className="primary-button">
            Back to top ↑
          </a>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-icon">✚</span>
          DOOMSDAY<span className="brand-dot">.</span>
        </a>

        <span>Built for healthcare and humanity.</span>
        <span>© 2026 DOOMSDAY</span>
      </footer>
    </main>
  )
}

export default HealthServicesInterface
