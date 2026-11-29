import Image from "next/image";
import Button from "./Button";

interface ProjectCardProps {
  image: string;
  status: string;
  title: string;
  tags?: string[];
  goalAmount?: string;
  raisedPercent?: number;
  raisedAmount?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function ProjectCard({
  image,
  status,
  title,
  tags = [],
  goalAmount,
  raisedPercent,
  raisedAmount,
  buttonText = "Give Now",
  buttonHref = "/give",
}: ProjectCardProps) {
  return (
    <div className="project-card">
      <div className="project-card-image">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
        <span className="status-badge">{status}</span>
      </div>
      <div className="project-card-body">
        <h4>{title}</h4>
        {tags.length > 0 && (
          <div className="project-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
        <div style={{ marginTop: "auto" }}>
          {goalAmount && raisedAmount && raisedPercent !== undefined && (
            <div className="funding-bar-wrap">
              <div className="funding-labels">
                <span>Goal {goalAmount}</span>
                <span>
                  {raisedPercent}% Raised {raisedAmount}
                </span>
              </div>
              <div className="funding-track">
                <div
                  className="funding-fill"
                  style={{ width: `${raisedPercent}%` }}
                />
              </div>
            </div>
          )}
          <Button href={buttonHref} variant="primary" className="w-full text-center">
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
}
