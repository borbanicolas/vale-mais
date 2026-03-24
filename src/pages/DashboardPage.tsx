import { useSite, defaultColors, defaultTexts } from "@/contexts/SiteContext";
import { useState } from "react";
import { RotateCcw, Palette, Type, Save } from "lucide-react";

// Helper to convert HSL string "H S% L%" to hex
const hslToHex = (hsl: string): string => {
  const parts = hsl.split(" ");
  const h = parseFloat(parts[0]) || 0;
  const s = (parseFloat(parts[1]) || 0) / 100;
  const l = (parseFloat(parts[2]) || 0) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// Helper to convert hex to HSL string
const hexToHsl = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};

const colorLabels: Record<string, string> = {
  primary: "Primária (Roxo)",
  secondary: "Secundária (Dourado)",
  accent: "Destaque",
  background: "Fundo",
  foreground: "Texto",
};

const textGroups = [
  {
    label: "Home — Hero",
    keys: ["hero.title", "hero.subtitle", "hero.slogan", "hero.cta", "hero.cta2"],
  },
  {
    label: "Home — Seções",
    keys: ["offer.title", "offer.text", "offer.item1", "offer.item2", "offer.item3", "specialists.title", "specialists.text", "compare.title", "howItWorks.title", "guarantee.title", "guarantee.text", "faq.title"],
  },
  {
    label: "Planos",
    keys: ["plans.headline", "plans.experience"],
  },
  {
    label: "Franqueado",
    keys: ["franchise.headline", "franchise.reality"],
  },
  {
    label: "Empresas",
    keys: ["business.headline", "business.subtitle"],
  },
];

const DashboardPage = () => {
  const { colors, texts, updateColor, updateText, resetAll } = useSite();
  const [activeTab, setActiveTab] = useState<"colors" | "texts">("colors");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="pt-16 min-h-screen bg-muted">
      <div className="max-w-5xl mx-auto section-padding py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">Edite os textos e cores do site</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetAll}
              className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-card transition-colors active:scale-[0.97]"
            >
              <RotateCcw size={14} />
              Resetar
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 active:scale-[0.97] transition-all"
            >
              <Save size={14} />
              {saved ? "Salvo!" : "Salvar"}
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("colors")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "colors" ? "bg-primary text-primary-foreground" : "bg-card border hover:bg-muted"
            }`}
          >
            <Palette size={14} />
            Cores
          </button>
          <button
            onClick={() => setActiveTab("texts")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "texts" ? "bg-primary text-primary-foreground" : "bg-card border hover:bg-muted"
            }`}
          >
            <Type size={14} />
            Textos
          </button>
        </div>

        {activeTab === "colors" && (
          <div className="bg-card rounded-2xl border p-8">
            <h2 className="font-display font-bold text-xl mb-6">Paleta de Cores</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {(Object.keys(colorLabels) as Array<keyof typeof colorLabels>).map((key) => (
                <div key={key}>
                  <label className="text-sm font-medium mb-2 block">{colorLabels[key]}</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={hslToHex(colors[key as keyof typeof colors])}
                      onChange={(e) => updateColor(key as keyof typeof colors, hexToHsl(e.target.value))}
                      className="w-12 h-12 rounded-lg cursor-pointer border-0 p-0"
                    />
                    <div
                      className="flex-1 h-12 rounded-lg border"
                      style={{ backgroundColor: `hsl(${colors[key as keyof typeof colors]})` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">
                    {hslToHex(colors[key as keyof typeof colors])}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-xl border bg-muted">
              <h3 className="font-semibold text-sm mb-4">Preview</h3>
              <div className="flex gap-3 flex-wrap">
                {Object.keys(colorLabels).map((key) => (
                  <div
                    key={key}
                    className="w-20 h-20 rounded-xl shadow-sm flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(${colors[key as keyof typeof colors]})`,
                      color: key === "foreground" || key === "primary" || key === "accent" ? "white" : "black",
                    }}
                  >
                    {key.slice(0, 3).toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "texts" && (
          <div className="space-y-6">
            {textGroups.map((group) => (
              <div key={group.label} className="bg-card rounded-2xl border p-8">
                <h2 className="font-display font-bold text-xl mb-6">{group.label}</h2>
                <div className="space-y-4">
                  {group.keys.map((key) => (
                    <div key={key}>
                      <label className="text-xs font-mono text-muted-foreground mb-1 block">{key}</label>
                      {(texts[key]?.length || 0) > 80 ? (
                        <textarea
                          value={texts[key] || ""}
                          onChange={(e) => updateText(key, e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 rounded-xl border bg-background text-sm resize-y focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                        />
                      ) : (
                        <input
                          type="text"
                          value={texts[key] || ""}
                          onChange={(e) => updateText(key, e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
