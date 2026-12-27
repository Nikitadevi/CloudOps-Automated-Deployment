import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const stages = [
  { name: 'Provision infrastructure', tool: 'Terraform', detail: 'Defines an EC2 web server, security group and infrastructure outputs.' },
  { name: 'Configure the server', tool: 'Ansible', detail: 'Connects securely via SSH, installs Nginx and copies the React build.' },
  { name: 'Serve the application', tool: 'Nginx', detail: 'Hosts the built frontend and serves HTTP requests on port 80.' },
];
function App() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];
  return (
    <div className="shell">
      <header>
        <a className="brand" href="#overview"><span className="mark">CO</span> CloudOps</a>
        <a className="repo" href="https://github.com/Nikitadevi/CloudOps-Automated-Deployment" target="_blank" rel="noreferrer">GitHub repository ↗</a>
      </header>
      <main id="overview">
        <div className="hero">
          <p className="eyebrow">DevOps project</p>
          <h1>Cloud deployment,<br />automated.</h1>
          <p>Provision an AWS web server, configure it remotely and deliver a React application through an automated workflow.</p>
          <span className="demo">Architecture demo · not live monitoring</span>
        </div>
        <div className="metrics">
          <article><span>Cloud provider</span><strong>AWS</strong><small>EC2 infrastructure</small></article>
          <article><span>Architecture</span><strong>2 nodes</strong><small>Control + web server</small></article>
          <article><span>Provisioning</span><strong>Terraform</strong><small>Infrastructure as code</small></article>
        </div>
        <section className="panel">
          <h2>Deployment workflow</h2>
          <div className="workflow">
            {stages.map((item, index) => <button key={item.tool} type="button" className={selected === index ? 'step active' : 'step'} aria-pressed={selected === index} onClick={() => setSelected(index)}><span>{item.tool}</span><strong>{item.name}</strong></button>)}
          </div>
          <div className="detail"><h3>{stage.name}</h3><p>{stage.detail}</p></div>
        </section>
        <section className="panel">
          <h2>Infrastructure architecture</h2>
          <div className="architecture">
            <div><small>EC2 · Control node</small><h3>CloudOps Control Server</h3><p>Terraform · Ansible · SSH</p></div>
            <span className="arrow" aria-hidden="true">→</span>
            <div><small>EC2 · Managed node</small><h3>CloudOps Web Server</h3><p>Nginx · React frontend</p></div>
          </div>
          <p className="note">This dashboard illustrates the deployment design. It does not query AWS or report actual server health.</p>
        </section>
      </main>
      <footer>CloudOps · Portfolio demonstration</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
