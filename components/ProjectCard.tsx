import Image from "next/image";
import Button from "./Button";

interface ProjectCardProps {
  image: string;
  status: string;
  title: string;
  tags?: string[];
  goalLabel?: string;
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
  goalLabel,
  goalAmount,
  raisedPercent,
  raisedAmount,
  buttonText = "Give Now",
  buttonHref = "/give",
}: ProjectCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
      <div className="relative h-52 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute top-3 left-3 bg-navy/85 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {status}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h4 className="text-lg font-bold text-dark-text mb-2 leading-snug">
          {title}
        </h4>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto">
          {goalAmount && raisedAmount && raisedPercent !== undefined && (
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>
                  Goal {goalAmount}
                </span>
                <span>
                  {raisedPercent}% Raised {raisedAmount}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-500"
                  style={{ width: `${raisedPercent}%` }}
                />
              </div>
            </div>
          )}
          <Button href={buttonHref} variant="solid" className="w-full text-center">
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
}
