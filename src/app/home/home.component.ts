import { Component } from '@angular/core';
import { MaterialModule } from '../material/material.module';
import { CommonModule, NgFor } from '@angular/common';
import { IconModule } from '../icon/icon.module';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faFileAlt, faEnvelope, faBriefcase, faFlask, faGraduationCap, IconDefinition } from '@fortawesome/free-solid-svg-icons';

type CvItem = {
  icon: IconDefinition;
  dates: string;
  location?: string;
  role: string;
  org: string;
  description?: string;
  current?: boolean;
};

type CompactSection = {
  id: string;
  title: string;
  items: { date: string; title: string; detail?: string }[];
};

type Publication = {
  type: 'Preprint' | 'Paper' | 'Poster' | 'Talk';
  date: string;
  title: string;
  authors?: string[];
  venue: string;
  note?: string;
  link?: { label: string; href: string };
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MaterialModule, CommonModule, NgFor, IconModule, FontAwesomeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  heroTitle = 'MSc Statistics';
  heroSubtitle = 'ETH Zürich';

  about = [
    "I'm an MSc student in Statistics at ETH Zürich, interested in causal inference for health research, especially longitudinal and time-to-event outcomes. Many causal results in medicine rest on assumptions that only partly hold: the causal graph is rarely known, similar patients tend to receive similar treatments, and study populations often differ from the patients who are eventually treated. I want to develop methods that are explicit about how much can be learned in these settings, and about which plausible assumptions would let us learn more.",
    "At ETH, I've worked with Dr. Olga Demler on the limits of survival prediction under competing risks. I'm also interested in using data to understand social problems, which I currently pursue at NADEL by analyzing how Swiss NGOs influence public perception. Before ETH, I wrote my undergraduate thesis on causal inference in unknown causal graphs with Prof. Rohit Bhattacharya at Williams College, then spent two years as a software engineer at InterSystems working with health data. Outside of research, I enjoy cycling, hiking, and reading."
  ];

  cvSections: { id: string; title: string; items: CvItem[] }[] = [
    {
      id: 'experience',
      title: 'Experience',
      items: [
        {
          icon: faFlask,
          dates: 'Jul 2026 – Present',
          location: 'Zürich',
          role: 'Graduate Research Assistant, Development Economics',
          org: 'NADEL, ETH Zürich',
          description: 'Analysis of NGO communication to donors.',
          current: true
        },
        {
          icon: faFlask,
          dates: 'Feb 2026 – Aug 2026',
          location: 'Zürich',
          role: 'Semester Research Project',
          org: 'Biomedical Informatics Lab, ETH Zürich',
          description: 'Evaluating survival models under competing risks.'
        },
        {
          icon: faBriefcase,
          dates: 'Jul 2023 – Jun 2025',
          location: 'USA',
          role: 'Software Developer',
          org: 'InterSystems Corporation',
          description: 'Open-source software for health data.'
        },
        {
          icon: faFlask,
          dates: 'May 2022 – Jun 2023',
          location: 'USA',
          role: 'Research Assistant',
          org: 'Department of Computer Science, Williams College',
          description: 'Covariate selection in unknown causal graphs.'
        },
        {
          icon: faBriefcase,
          dates: 'May 2021 – Sep 2021',
          location: 'USA',
          role: 'Machine Learning Engineer Intern',
          org: 'OneMarketData LLC',
          description: 'Forecasting models for market data.'
        }
      ]
    },
    {
      id: 'education',
      title: 'Education',
      items: [
        {
          icon: faGraduationCap,
          dates: 'Sep 2025 – Present',
          location: 'Zürich',
          role: 'MSc Statistics',
          org: 'ETH Zürich',
          description: 'Expected completion: Spring 2027.',
          current: true
        },
        {
          icon: faGraduationCap,
          dates: 'Sep 2019 – Jun 2023',
          location: 'USA',
          role: 'B.A. Computer Science & Statistics',
          org: 'Williams College',
          description: 'Highest Honors. Thesis advised by Prof. Rohit Bhattacharya.'
        },
        {
          icon: faGraduationCap,
          dates: 'Spring 2022',
          location: 'Budapest',
          role: 'Exchange Semester',
          org: 'AIT Budapest'
        }
      ]
    }
  ];

  teaching: CompactSection = {
    id: 'teaching',
    title: 'Teaching',
    items: [
      { date: '2022–23', title: 'Statistics TA, Williams College', detail: 'Statistical Learning and Data Mining · Regression Theory and Applications' },
      { date: '2020–21', title: 'Computer Science TA, Williams College', detail: 'Algorithm Analysis · Computer Organization · Data Structures' }
    ]
  };

  awards: CompactSection = {
    id: 'awards',
    title: 'Awards & Competitions',
    items: [
      { date: 'Mar 2026', title: '2nd Place, SkillCorner Hackathon' },
      { date: 'Nov 2025', title: '1st Place, Cycling Hack Zürich' },
      { date: 'Feb 2025', title: '1st Place, InterSystems Hackathon' },
      { date: 'Jun 2023', title: 'Sam Goldberg Colloquium Prize, Williams' },
      { date: '2019–23', title: 'V-Nee Yeh 1981 Scholarship (full scholarship)' },
      { date: '2019', title: 'QuestBridge Scholar · National Merit Scholar' }
    ]
  };

  service: CompactSection = {
    id: 'service',
    title: 'Service',
    items: [
      { date: 'Since 2026', title: 'Board Member, Ethics Forum, ETH Zürich' },
      { date: '2019–23', title: 'Co-President, Williams Secular Club' },
      { date: '2017–19', title: 'Volunteer Chess Tutor, Elting Memorial Library, New Paltz, NY' }
    ]
  };

  /** Left column: Experience + Teaching. Right column: Education + Awards + Service. */
  columns = [
    { cv: this.cvSections[0], compact: [this.teaching] },
    { cv: this.cvSections[1], compact: [this.awards, this.service] }
  ];

  readonly me = 'E. Tamarchenko';

  publications: Publication[] = [
    {
      type: 'Preprint',
      date: '2026',
      title: 'Attainable AUROC for Prognostic Models with Competing Events',
      authors: [this.me, 'A. Kerekes', 'O. Demler'],
      venue: 'Manuscript in preparation'
    },
    {
      type: 'Poster',
      date: 'May 2023',
      title: 'Differentiable Covariate Selection for Backdoor Adjustment',
      venue: 'American Causal Inference Conference (ACIC), Austin'
    },
    {
      type: 'Talk',
      date: 'May 2023',
      title: 'Combining Optimal Adjustment Set Selection and Post-Selection Inference in Unknown Causal Graphs',
      venue: 'Computer Science Colloquium, Williams College',
      link: { label: 'Thesis PDF', href: '/assets/Elijah_Tamarchenko_Thesis.pdf' }
    },
    {
      type: 'Talk',
      date: 'Mar 2023',
      title: 'Predicting Movie Ratings using Supervised Latent Dirichlet Allocation Models',
      venue: 'Statistics Colloquium, Williams College',
      note: 'Awarded the Sam Goldberg Colloquium Prize'
    }
  ];

  links = [
    { link: 'https://github.com/etchenko', icon: faGithub, label: 'GitHub profile' },
    { link: 'https://www.linkedin.com/in/etchenko/', icon: faLinkedin, label: 'LinkedIn profile' },
    { link: 'mailto:etchenko@pm.me', icon: faEnvelope, label: 'Email Elijah' },
    { link: '/assets/ElijahTamarchenkoCV.pdf', icon: faFileAlt, label: 'Curriculum vitae PDF' }
  ];
}
