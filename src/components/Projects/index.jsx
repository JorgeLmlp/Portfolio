import { useState } from "react";
import { useLanguage } from "../../context/languageContext";
import "./style.css";

const projects = [
  [
    "Seniores",
    "Seniores-Project",
    "full",
    "Aplicativo de acompanhamento de saúde de idosos, com API REST, gestão de medicamentos, consultas e rotina de cuidados.",
    "Elderly care app with a REST API, medication management, appointments and care routines.",
    [
      "Flutter",
      "Flask",
      "SQLAlchemy",
      "MySQL"
    ]
  ],
  [
    "Dashboard IDH",
    "DASHBOARD-IDH",
    "data",
    "Projeto em equipe para comparar a evolução do IDH de cinco estados brasileiros, com filtros e gráficos interativos.",
    "Team project comparing HDI trends across five Brazilian states using filters and interactive charts.",
    [
      "Python",
      "Pandas",
      "Streamlit",
      "Plotly"
    ]
  ],
  [
    "Censo de 1872",
    "censo_1872_dash",
    "data",
    "Análise exploratória de dados históricos sobre a população livre e escravizada, com tabelas e visualizações.",
    "Exploratory analysis of historical data on free and enslaved populations, with tables and charts.",
    [
      "Python",
      "Pandas",
      "Streamlit",
      "Plotly"
    ]
  ],
  [
    "Pão de Deus",
    "analise_dados/blob/main/padaria_dash.py",
    "data",
    "Dashboard de estudo com dados simulados de produtos, estoque, vendas e cálculo de receita.",
    "Practice dashboard using simulated product, inventory and sales data with revenue calculations.",
    [
      "Python",
      "Pandas",
      "Streamlit"
    ]
  ],
  [
    "Biblioteca Android",
    "biblioteca_root_kotlin",
    "mobile",
    "Aplicativo Android de biblioteca com interface declarativa, persistência local e integração HTTP.",
    "Android library app with declarative UI, local persistence and HTTP integration.",
    [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "Retrofit"
    ]
  ]
];

export function Projects() {
  const { language } = useLanguage();
  const pt = language === "pt";
  const [filter, setFilter] = useState("all");
  const categories = { all: pt ? "Todos" : "All", full: "Full stack", data: pt ? "Dados" : "Data", mobile: "Mobile" };
  const visible = projects.filter((project) => filter === "all" || project[2] === filter);

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="projects-inner">
        <span className="projects-kicker">03 / {pt ? "PORTFÓLIO" : "PORTFOLIO"}</span>
        <h2 id="projects-title">{pt ? "PROJETOS" : "PROJECTS"}</h2>
        <p className="projects-intro">{pt ? "Uma seleção de projetos públicos de engenharia de software e análise de dados." : "A selection of public software engineering and data analysis projects."}</p>
        <div className="projects-filters" role="group" aria-label={pt ? "Filtrar projetos" : "Filter projects"}>
          {Object.entries(categories).map(([key, label]) => (
            <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
        <div className="projects-grid">
          {visible.map(([name, path, category, descriptionPt, descriptionEn, stack]) => (
            <article key={path} className="project-card">
              <span className="project-category">{categories[category]}</span>
              <h3>{name}</h3>
              <p>{pt ? descriptionPt : descriptionEn}</p>
              <ul className="project-stack" aria-label={pt ? "Tecnologias" : "Technologies"}>
                {stack.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <a href={`https://github.com/JorgeLmlp/${path}`} target="_blank" rel="noopener noreferrer">{pt ? "Ver código" : "View code"} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <a className="projects-all" href="https://github.com/JorgeLmlp?tab=repositories" target="_blank" rel="noopener noreferrer">{pt ? "Todos os repositórios" : "All repositories"} ↗</a>
      </div>
    </section>
  );
}
