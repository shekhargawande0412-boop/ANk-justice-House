import React from "react";
import { Scale, FileText, HeartHandshake } from "lucide-react";

export default function Home() {
  return (
    <div style={pageStyle}>

      {/* Top Contact Bar */}
      <div style={topBar}>
        📞 9765769956 | ✉ ankjustticcee56@gmail.com | Sangamner, Maharashtra
      </div>

      {/* Header */}
      <header style={headerStyle}>
        <div style={logoWrap}>
          <img
            src="/logo.png"
            alt="ANK Justticcee House"
            style={logoStyle}
            onError={(e)=>{(e.currentTarget as HTMLImageElement).style.display='none'}}
          />

          <div>
            <h1 style={firmName}>ANK</h1>
            <h2 style={firmSub}>JUSTTICCEE HOUSE</h2>
          </div>
        </div>

        <nav>
          <a href="#services" style={navLink}>Services</a>
          <a href="#criminal" style={navLink}>Criminal Law</a>
          <a href="#office-services" style={navLink}>Office Services</a>
          <a href="#contact" style={navLink}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={heroWrap}>
        <div style={heroLeft}>
          <h1 style={heroMainTitle}>Your Partner on the Path to Justice</h1>

          <p style={heroSubText}>
            We stand by your side, providing expert legal guidance and unwavering support to protect your rights and ensure justice is served.
          </p>

          <a href="#contact" style={heroCTA}>Schedule a Consultation</a>
        </div>

        <div style={heroRight}>
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f"
            alt="Advocate"
            style={heroImage}
            onError={(e)=>{(e.currentTarget as HTMLImageElement).style.display='none'}}
          />
        </div>
      </section>

      {/* Services */}
      <section id="services" style={section}>
        <h2 style={sectionTitle}>Legal Services</h2>

        <div style={grid}>
          <Card
            icon={<Scale size={34} color="#C6A75E" />}
            title="Legal Consultancy"
            text="Expert legal consultancy for individuals and businesses with strategic legal solutions."
            image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85"
          />

          <Card
            icon={<FileText size={34} color="#C6A75E" />}
            title="All Types Of Notices"
            text="Professional drafting of legal notices for civil, criminal and corporate matters."
            image="https://images.unsplash.com/photo-1589998059171-988d887df646"
          />

          <Card
            icon={<HeartHandshake size={34} color="#C6A75E" />}
            title="Matrimonial Disputes"
            text="Expert legal assistance for divorce matters, family disputes, alimony issues, and mediation support."
            image="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=60"
          />
        </div>
      </section>

      {/* Criminal Law */}
      <Section id="criminal" title="Criminal Law Expertise">
        <Card
          title="Criminal Defense"
          text="Professional defense representation for all criminal matters."
          image="https://images.unsplash.com/photo-1589391886645-d51941baf7fb"
        />

        <Card
          title="Bail & FIR Matters"
          text="Legal assistance for anticipatory bail, FIR issues and police matters."
          image="https://images.unsplash.com/photo-1589578527966-fdac0f44566c"
        />

        <Card
          title="Cyber Crime & Assault Cases"
          text="Expert handling of cyber crimes, fraud and serious criminal offenses."
          image="https://images.unsplash.com/photo-1510519138101-570d1dca3d66"
        />
      </Section>

      {/* Nyay Subscription Plans */}
      <section style={section}>
        <h2 style={sectionTitle}>Nyay Series Subscription Plans</h2>

        <div style={grid}>

          <div style={card}>
            <h3 style={{color:"#0A1F44"}}>Nyay Sathi Plan</h3>
            <p><b>₹6,000 / Month</b></p>
            <p>Ideal for individuals and small businesses needing regular legal guidance.</p>
            <ul>
              <li>Up to 3 Legal Consultations</li>
              <li>Drafting of Legal Notices</li>
              <li>Basic Contract Review</li>
              <li>Email Legal Guidance</li>
            </ul>
            <a href="#contact" style={readMore}>Get Plan Details</a>
          </div>

          <div style={card}>
            <h3 style={{color:"#0A1F44"}}>Nyay Setu Plan</h3>
            <p><b>₹12,200 / Month</b></p>
            <p>Suitable for growing businesses requiring frequent legal support.</p>
            <ul>
              <li>Up to 6 Legal Consultations</li>
              <li>Contract Drafting & Review</li>
              <li>Business Legal Advisory</li>
              <li>Priority Response</li>
            </ul>
            <a href="#contact" style={readMore}>Get Plan Details</a>
          </div>

          <div style={card}>
            <h3 style={{color:"#0A1F44"}}>Nyay Disha Plan</h3>
            <p><b>₹18,500 / Month</b></p>
            <p>Comprehensive legal protection for companies and organizations.</p>
            <ul>
              <li>Unlimited Legal Consultations</li>
              <li>Advanced Legal Documentation</li>
              <li>Strategic Legal Advisory</li>
              <li>Priority Legal Support</li>
            </ul>
            <a href="#contact" style={readMore}>Get Plan Details</a>
          </div>

        </div>
      </section>

      {/* POSH Training */}
      <section style={section}>
        <h2 style={sectionTitle}>POSH Training & Compliance</h2>

        <div style={grid}>

          <Card
            title="Employee Awareness Training"
            text="Workplace awareness training under POSH Act to ensure safe work environment."
            image="https://images.unsplash.com/photo-1552664730-d307ca884978"
          />

          <Card
            title="Internal Committee Training"
            text="Training for Internal Committee members on investigation procedures and compliance."
            image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          />

          <Card
            title="POSH Policy Drafting"
            text="Professional drafting and implementation of POSH workplace policies."
            image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
          />

          <Card
            title="Annual Compliance Support"
            text="POSH policy review, annual training programs, IC guidance and legal advisory."
            image="https://images.unsplash.com/photo-1521791055366-0d553872125f"
          />

        </div>
      </section>

      <OfficeServices />

      {/* Contact */}
      <section id="contact" style={section}>
        <h2 style={sectionTitle}>Contact</h2>

        <div style={contactBox}>
          <p><b>Mobile:</b> 9765769956</p>
          <p><b>Email:</b> ankjustticcee56@gmail.com</p>

          <p>
            <b>Office Address:</b> 2nd Floor, Saish Business Park, Behind Joshi Sweet,
            Sangamner, Maharashtra
          </p>

          <div style={{marginTop:20}}>
            <a href="mailto:ankjustticcee56@gmail.com" style={goldButton}>Email</a>

            <a
              href="https://wa.me/919765769956"
              target="_blank"
              rel="noopener noreferrer"
              style={outlineButton}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={footer}>
        © 2026 ANK Justticcee House | All Rights Reserved
      </footer>

      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/919765769956"
        style={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>

    </div>
  );
}

function Section({title, children, id}:any){
  return(
    <section id={id} style={section}>
      <h2 style={sectionTitle}>{title}</h2>
      <div style={grid}>{children}</div>
    </section>
  )
}

function Card({title,text,image,icon}:any){
  return(
    <div style={card}>

      {image && <img src={image} alt={title} style={cardImage}/>} 

      {icon && <div style={{marginBottom:10}}>{icon}</div>}

      <h3 style={{color:"#0A1F44"}}>{title}</h3>
      <p style={{color:"#555"}}>{text}</p>

      <a href="#contact" style={readMore}>Read More</a>

    </div>
  )
}

function OfficeServices(){

  const [open,setOpen] = React.useState(false)

  const primary=[
    "Agricultural Land Disputes",
    "Arbitration",
    "Anticipatory Bail",
    "Bail Matters",
    "Civil Suits",
    "Cheque Bounce Cases"
  ]

  const more=[
    "Corporate Contracts",
    "Divorce Petitions",
    "Domestic Violence",
    "Property Disputes",
    "Succession Certificates",
    "Writ Petitions"
  ]

  return(

    <section id="office-services" style={section}>

      <h2 style={sectionTitle}>Office Services</h2>

      <div style={grid}>

        {primary.map((s,i)=>(
          <div key={i} style={serviceCard}>{s}</div>
        ))}

        {open && more.map((s,i)=>(
          <div key={"m"+i} style={serviceCard}>{s}</div>
        ))}

      </div>

      <div style={{textAlign:"center",marginTop:40}}>

        <button onClick={()=>setOpen(!open)} style={viewButton}>
          {open?"Show Less":"View More Services"}
        </button>

      </div>

    </section>
  )
}

/* STYLES */

const pageStyle={fontFamily:"Poppins, sans-serif",background:"#fff"}

const topBar={background:"#C6A75E",padding:"8px",textAlign:"center",fontSize:14}

const headerStyle={background:"#0A1F44",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 60px"}

const logoWrap={display:"flex",alignItems:"center",gap:15}

const logoStyle={height:80,width:80,objectFit:"contain"}

const firmName={color:"white",margin:0,fontSize:26}

const firmSub={color:"#C6A75E",margin:0,fontSize:18}

const navLink={color:"#C6A75E",marginLeft:20,textDecoration:"none",fontWeight:600}

const heroWrap={display:"flex",alignItems:"center",justifyContent:"space-between",background:"#0A1F44",color:"white",padding:"100px 60px",gap:40,flexWrap:"wrap"}

const heroLeft={flex:"1",minWidth:300}

const heroRight={flex:"1",display:"flex",justifyContent:"center"}

const heroImage={width:"380px",borderRadius:"12px",transform:"rotate(8deg)",boxShadow:"0 20px 40px rgba(0,0,0,0.4)"}

const heroMainTitle={fontSize:"48px",lineHeight:1.2,marginBottom:20}

const heroSubText={fontSize:"18px",maxWidth:500,marginBottom:30,color:"#ddd"}

const heroCTA={background:"#C6A75E",padding:"14px 28px",borderRadius:"30px",textDecoration:"none",color:"#000",fontWeight:600,display:"inline-block"}

const goldButton={background:"#C6A75E",padding:"12px 26px",borderRadius:30,textDecoration:"none",color:"#000",fontWeight:600,margin:8}

const outlineButton={...goldButton,background:"transparent",border:"2px solid #C6A75E",color:"white"}

const section={padding:"90px 60px",maxWidth:1200,margin:"auto"}

const sectionTitle={textAlign:"center",fontSize:36,color:"#0A1F44",marginBottom:50}

const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:30}

const card={background:"#fff",padding:30,borderRadius:12,boxShadow:"0 10px 25px rgba(0,0,0,0.08)"}

const cardImage={width:"100%",height:200,objectFit:"cover",borderRadius:10,marginBottom:15}

const readMore={marginTop:15,display:"inline-block",background:"#C6A75E",padding:"8px 16px",borderRadius:20,textDecoration:"none",color:"#000",fontWeight:600}

const serviceCard={background:"#f9f9f9",padding:20,borderRadius:10,textAlign:"center"}

const viewButton={background:"#C6A75E",border:"none",padding:"12px 30px",borderRadius:30,fontWeight:600,cursor:"pointer"}

const contactBox={background:"#f9f9f9",padding:30,borderRadius:12}

const footer={background:"#0A1F44",color:"#C6A75E",textAlign:"center",padding:25}

const whatsapp={position:"fixed",bottom:20,right:20,background:"#25D366",color:"white",padding:"14px 20px",borderRadius:30,textDecoration:"none",fontWeight:600}
