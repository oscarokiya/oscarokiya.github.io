import { useState } from 'react';
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Trophy } from "lucide-react";

export const Experience = () => {
  const [visibleWinsIndex, setVisibleWinsIndex] = useState(0);

  const experiences = [
    {
      title: "Senior DevOps Engineer",
      company: "4G Capital, Nairobi",
      period: "Mar 2022 – Present",
      description: "Platform, delivery and cloud infrastructure for a fintech lender serving 800,000+ customers: 85 production services and 53 jobs on GCP Cloud Run.",
      technologies: ["GCP", "AWS", "Terraform", "Cloud Run", "GitHub Actions", "Apigee", "OpenSearch"],
      wins: [
        "Built a self-service infrastructure platform: versioned Terraform modules generated from a per-service spec, an OPA/Conftest policy that only allows approved modules, and a least-privilege deployer identity through Workload Identity Federation. 33 services run on it; I moved 15 of them with no resources recreated.",
        "After the move to trunk-based development with reusable GitHub Actions and Cloud Deploy pipelines, production deployments rose 5x (~19 to ~93 a month) and the change failure rate fell from 17% to under 2%.",
        "Built the infrastructure for our AWS serverless platform (Lambda, DynamoDB, API Gateway), helped plan the AWS-to-GCP migration, and delivered infrastructure and CI/CD for migrating services. Moved production for 24 services to GCP africa-south1.",
        "Designed payment validation workflows on Mambu Process Orchestrator, later carried into the Cloud Run platform. Built the M-Pesa C2B callback gateway and co-built the payment idempotency control that prevents double settlement.",
        "Built a self-service bulk SMS tool (FastAPI on Cloud Run) that lets 9 operations staff send ~760k SMS a month at 99.6% success without engineering involvement.",
        "Delivered CI/CD for all 68 Apigee X API proxies, with shared token-verification policies and Terraform-managed configuration.",
        "Built SLO and incident dashboards in OpenSearch, delivered the release pipeline for a Dataflow audit pipeline handling ~800k events a day, and routed Security Command Center findings to engineering.",
        "Mentored 4 junior DevOps engineers, wrote a 24-week mentorship curriculum, and designed the SRE hiring take-home assessment."
      ]
    },
    {
      title: "DevOps Engineer",
      company: "Ajua, Nairobi",
      period: "Jun 2021 – Jun 2022",
      description: "Modernised the infrastructure platform, moving services from EC2 to containers on AWS ECS with Terraform-managed infrastructure.",
      technologies: ["AWS", "ECS", "Terraform", "Vault", "Consul", "PostgreSQL"],
      wins: [
        "Consolidated multi-region infrastructure (N. Virginia and Oregon into Ireland) and introduced CloudFront, cutting latency by 75% and infrastructure spend by 40%.",
        "Migrated all services from EC2 to AWS ECS, standardising deployments.",
        "Configured HashiCorp Vault and Consul for secrets management and service discovery, and adopted Terraform for all provisioning.",
        "Migrated PostgreSQL from self-managed EC2 to AWS RDS with replication, and consolidated client VPN connectivity."
      ]
    },
    {
      title: "AWS Cloud Consultant",
      company: "Recon AI, Helsinki (Remote)",
      period: "Jan 2021 – Mar 2021",
      description: "Migrated an international client's infrastructure from a contractor-managed GCP environment to AWS.",
      technologies: ["AWS", "CloudFormation", "GitLab CI", "EC2", "Auto Scaling"],
      wins: [
        "Gathered requirements and architected a scalable, resilient AWS solution (CloudFormation, EC2, ALB, Auto Scaling Groups), presenting the migration design and trade-offs to client stakeholders.",
        "Integrated GitLab with AWS to automate CI/CD, and implemented backup and disaster recovery using S3 and EBS snapshots."
      ]
    }
  ];

  const handleToggleWins = (index) => {
    setVisibleWinsIndex(visibleWinsIndex === index ? null : index);
  };

  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Career Roadmap</h2>

          <div className="relative">
            {/* Vertical Roadmap Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 dark:bg-gray-800 rounded-full"></div>

            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`
                  mb-12 flex flex-col items-center w-full relative
                  md:flex-row md:justify-center md:items-start
                `}
              >
                {/* Roadmap Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full z-10"></div>
                
                {/* Main Experience Card */}
                <Card 
                  className={`
                    relative w-full md:w-[45%] z-0 
                    ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto md:order-last'}
                    group hover:shadow-xl hover:shadow-primary/20 transition-all duration-500 hover:border-primary/20
                  `}
                >
                  <CardContent className="p-6">
                    <CardTitle 
                      className="text-xl group-hover:text-primary transition-colors duration-300"
                    >
                      {exp.title}
                    </CardTitle>
                    <p className="text-lg text-primary font-medium">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* View/Hide Wins Button */}
                    <div className="mt-4 flex items-center justify-end">
                      <Button 
                        variant="ghost" 
                        className="p-2 h-auto text-muted-foreground hover:bg-transparent hover:text-primary/80 transition-colors"
                        onClick={() => handleToggleWins(index)}
                      >
                        <span className="text-xs mr-1">
                          {visibleWinsIndex === index ? 'Hide Wins' : 'View Wins'}
                        </span>
                        <Trophy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Conditional rendering of Wins Card */}
                {visibleWinsIndex === index && (
                  <Card 
                    className={`
                      w-full md:w-[45%] mt-4 md:mt-0 z-0
                      group hover:shadow-xl hover:shadow-primary/20 transition-all duration-500 hover:border-primary/20
                      ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}
                    `}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center text-lg font-bold mb-2">
                        <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
                        Key Accomplishments
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                        {exp.wins.map((win, i) => (
                          <li key={i}>{win}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="outline" size="lg" asChild>
              <a href={`${import.meta.env.BASE_URL}CV_Oscar_Okiya.pdf`} download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};