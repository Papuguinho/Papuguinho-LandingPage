import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { developers, type Developer } from "@/data/developersData";
import { supporters, type Supporter } from "@/data/supportersData";
import { Link } from "react-router-dom";

type PersonCardProps = {
  name: string;
  role: string;
  initials: string;
  image?: string;
};

const PersonCard = ({ name, role, initials, image }: PersonCardProps) => {
  return (
    <div className="h-[13rem] w-full text-center sm:h-[14rem] lg:h-[15rem]">
      <div className="flex h-full flex-col items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28 lg:h-32 lg:w-32">
          <Avatar className="h-24 w-24 rounded-full sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            {image && <AvatarImage src={image} alt={name} />}
            <AvatarFallback className="bg-primary/20 text-base font-bold text-primary lg:text-lg">
              {initials}
            </AvatarFallback>
          </Avatar>
        </div>
        <h3 className="mb-1 flex h-[2rem] items-center justify-center break-words text-[0.65rem] font-semibold uppercase leading-tight text-foreground sm:text-xs lg:text-sm">
          {name}
        </h3>
        <p className="mx-auto flex h-[2.5rem] max-w-[15rem] items-start justify-center break-words text-[0.6rem] font-medium leading-tight text-primary sm:text-[0.7rem] lg:text-xs">
          {role}
        </p>
      </div>
    </div>
  );
};

const Developers = () => {
  return (
    <section id="developers" className="bg-background">
      {/* Desenvolvedores */}
      <div className="animate-fade-in-up px-4 py-6 text-center sm:py-8">
        <h2 className="mx-auto break-words text-center font-display text-2xl font-bold uppercase leading-tight text-primary sm:text-3xl">
          Desenvolvedores
        </h2>
        <p className="mx-auto mt-1 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          Conheça a equipe por trás do Papuguinho
        </p>
      </div>

      <div className="bg-white pb-6 pt-10 sm:pb-8 sm:pt-12">
        <div className="container mx-auto flex flex-wrap justify-center gap-x-3 gap-y-4 px-4 sm:gap-x-4 sm:gap-y-6">
          {developers.map((dev) => (
            <div
              key={dev.name}
              className="basis-[calc(50%-0.375rem)] sm:basis-[calc(33.333%-0.667rem)] lg:basis-[calc(25%-0.75rem)]"
            >
              <PersonCard name={dev.name} role={dev.role} initials={dev.initials} image={dev.image} />
            </div>
          ))}
        </div>

        {/* Com apoio de */}
        <div className="container mx-auto mt-12 px-4">
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:text-sm">
              Com apoio de
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-4 sm:gap-x-4 sm:gap-y-6">
            {supporters.map((supporter) => (
              <div
                key={supporter.name}
                className="basis-[calc(50%-0.375rem)] sm:basis-[calc(33.333%-0.667rem)] lg:basis-[calc(25%-0.75rem)]"
              >
                <PersonCard name={supporter.name} role={supporter.role} initials={supporter.initials} image={supporter.image} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 text-center">
          <Button asChild>
            <Link to="/desenvolvedores">Saiba mais</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Developers;