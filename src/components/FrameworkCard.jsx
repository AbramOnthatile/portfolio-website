import { Card } from 'react-bootstrap';
import {
  siBootstrap,
  siCss,
  siDjango,
  siExpress,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siLaravel,
  siMui,
  siMysql,
  siNodedotjs,
  siPhp,
  siPostman,
  siPython,
  siReact,
  siSqlite,
  siSpringboot
} from 'simple-icons';
import { Bug, CheckCircle2, ClipboardList, Code2, Database, ListChecks, Network, RotateCcw, TestTube2 } from 'lucide-react';

const technologyIcons = {
  javascript: siJavascript,
  python: siPython,
  php: siPhp,
  springboot: siSpringboot,
  django: siDjango,
  flask: siFlask,
  laravel: siLaravel,
  express: siExpress,
  nodedotjs: siNodedotjs,
  react: siReact,
  bootstrap: siBootstrap,
  mui: siMui,
  html5: siHtml5,
  css: siCss,
  mysql: siMysql,
  sqlite: siSqlite,
  git: siGit,
  github: siGithub,
  intellijidea: siIntellijidea,
  postman: siPostman
};

const practiceIcons = {
  'manual-testing': CheckCircle2,
  'test-planning': ClipboardList,
  'test-cases': ListChecks,
  'functional-testing': TestTube2,
  'bug-reporting': Bug,
  'api-testing': Network,
  'regression-testing': RotateCcw,
  database: Database,
  java: Code2,
  visualstudiocode: Code2
};

export default function FrameworkCard({ technology, index = 0 }) {
  const icon = technologyIcons[technology.icon];
  const PracticeIcon = practiceIcons[technology.icon] || Code2;
  const technologyColor = icon ? `#${icon.hex}` : 'var(--cyan)';

  return (
    <Card className="framework-card h-100">
      <Card.Body>
        <div className="framework-card-topline">
          <span className="technology-icon" style={{ '--technology-color': technologyColor }} aria-hidden="true">
            {icon
              ? <svg viewBox="0 0 24 24"><path d={icon.path} /></svg>
              : <PracticeIcon size={20} strokeWidth={1.8} />}
          </span>
          <span className="framework-card-index" aria-hidden="true">TECH / {String(index + 1).padStart(2, '0')}</span>
        </div>
        <h4>{technology.name}</h4>
        <p>{technology.description}</p>
      </Card.Body>
    </Card>
  );
}