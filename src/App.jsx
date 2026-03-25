import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ProblemStatement } from './components/sections/ProblemStatement';
import { SolutionSteps } from './components/sections/SolutionSteps';
import { DashboardDemo } from './components/sections/DashboardDemo';
import { ScoreExplainer } from './components/sections/ScoreExplainer';
import { ImpactStats } from './components/sections/ImpactStats';
import { Team } from './components/sections/Team';

function App() {
  return (
    <div className="font-body text-dark selection:bg-primary/20 selection:text-primary min-h-screen flex flex-col pt-16">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemStatement />
        <SolutionSteps />
        <DashboardDemo />
        <ScoreExplainer />
        <ImpactStats />
        <Team />
      </main>
      <Footer />
    </div>
  );
}

export default App;
