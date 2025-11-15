import { useLanguage } from "@/contexts/LanguageContext";
import { Card } from "@/components/ui/card";
import { Sparkles, Sliders } from "lucide-react";
import { motion } from "framer-motion";

interface ModeSelectionProps {
  onSelect: (mode: "quick" | "detailed") => void;
}

export function ModeSelection({ onSelect }: ModeSelectionProps) {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
    >
      {/* Quick Mode */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          onClick={() => onSelect("quick")}
          className="p-8 cursor-pointer hover-elevate active-elevate-2 transition-all border-2 hover:border-primary/50"
          data-testid="card-quick-mode"
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 rounded-full bg-primary/20">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{t("quickMode")}</h3>
            <p className="text-muted-foreground">{t("quickModeDesc")}</p>
          </div>
        </Card>
      </motion.div>

      {/* Detailed Mode */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          onClick={() => onSelect("detailed")}
          className="p-8 cursor-pointer hover-elevate active-elevate-2 transition-all border-2 hover:border-chart-2/50"
          data-testid="card-detailed-mode"
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 rounded-full bg-chart-2/20">
              <Sliders className="w-8 h-8 text-chart-2" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{t("detailedMode")}</h3>
            <p className="text-muted-foreground">{t("detailedModeDesc")}</p>
          </div>
        </Card>
      </motion.div>

      {/* Beam Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-chart-2 to-primary animate-beam-pulse"
        />
      </div>
    </motion.div>
  );
}
