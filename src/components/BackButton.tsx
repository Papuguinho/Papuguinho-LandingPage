import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary"
    >
      <ArrowLeft className="h-4 w-4" />
      Voltar
    </Button>
  );
};

export default BackButton;
