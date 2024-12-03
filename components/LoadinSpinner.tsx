import { Clapperboard } from "lucide-react";


export const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-[100vh]">
      <Clapperboard width={100} height={100} className="animate-spin m-auto  text-[800px]" />
    </div>
  );
};
