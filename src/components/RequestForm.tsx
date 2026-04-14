import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";

interface RequestFormProps {
  open: boolean;
  onClose: () => void;
  initialProduct?: string;
}

const RequestForm = ({ open, onClose, initialProduct }: RequestFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    manto: initialProduct || "",
    ano: "",
    tamanho: "",
    personalizar: null as "sim" | "não" | null,
    nome: "",
    numero: "",
  });

  useEffect(() => {
    if (open) {
      setStep(1);
      setFormData({
        manto: initialProduct || "",
        ano: "",
        tamanho: "",
        personalizar: null,
        nome: "",
        numero: "",
      });
    }
  }, [open, initialProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    if (!formData.manto || !formData.tamanho) {
      return;
    }
    
    const personalizacaoStr = formData.personalizar === "sim" 
      ? `Sim\nNome: ${formData.nome}\nNúmero: ${formData.numero}`
      : "Não";
    
    const msg = `Olá! Tenho interesse em um manto:\n\n` +
      `Manto: ${formData.manto}\n` +
      `Ano: ${formData.ano}\n` +
      `Tamanho: ${formData.tamanho}\n` +
      `Personalização: ${personalizacaoStr}`;
    
    const whatsappUrl = `https://wa.me/558185402833?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  const nextStep = () => {
    if (step === 3 && formData.personalizar === "não") {
      setStep(5);
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step === 5 && formData.personalizar === "não") {
      setStep(3);
    } else {
      setStep(step - 1);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gold-subtle bg-background px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-primary bg-card"
          >
            <div className="flex items-center justify-between border-b border-gold-subtle p-6">
              <h2 className="font-heading text-xl font-bold uppercase text-gradient-gold">Solicitar Manto</h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>

            {/* Progress */}
            <div className="flex gap-1.5 px-6 pt-4">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    step >= s ? "bg-gradient-gold" : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="p-6">
              {step === 1 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Manto / Time / Seleção
                    </label>
                    <input
                      name="manto"
                      placeholder="Ex: Flamengo, Barcelona, Brasil"
                      value={formData.manto}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Quantidade
                    </label>
                    <input
                      type="number"
                      name="quantidade"
                      min="1"
                      value={formData.quantidade}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Categoria (Opcional)
                    </label>
                    <select name="categoria" value={formData.categoria} onChange={handleChange} className={inputClass}>
                      <option value="">Selecione</option>
                      <option value="Brasileirão">Brasileirão</option>
                      <option value="LaLiga">LaLiga</option>
                      <option value="Copa 2026">Copa 2026</option>
                      <option value="Outros">Outros</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Tamanho
                    </label>
                    <select name="tamanho" value={formData.tamanho} onChange={handleChange} className={inputClass}>
                      <option value="">Selecione</option>
                      {["P", "M", "G", "GG", "XGG"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Personalização (Nome/Número)
                    </label>
                    <input 
                      name="personalizacao" 
                      placeholder="Ex: Neymar Jr #10 (Opcional)" 
                      value={formData.personalizacao} 
                      onChange={handleChange} 
                      className={inputClass} 
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="mb-1.5 block font-heading text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Observações (opcional)
                    </label>
                    <textarea
                      name="observacoes"
                      rows={4}
                      placeholder="Algo mais que devemos saber?"
                      value={formData.observacoes}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div className="rounded-lg border border-gold-subtle bg-background p-4">
                    <h4 className="mb-2 font-heading text-sm font-bold text-foreground">Resumo do pedido</h4>
                    <div className="space-y-1 font-body text-xs text-muted-foreground">
                      <p>Manto: <span className="text-foreground">{formData.manto || "—"}</span></p>
                      <p>Tamanho: <span className="text-foreground">{formData.tamanho || "—"}</span></p>
                      <p>Personalização: <span className="text-foreground">{formData.personalizacao || "Sem personalização"}</span></p>
                      <p>Quantidade: <span className="text-foreground">{formData.quantidade}</span></p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 border-t border-gold-subtle p-6">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 rounded-full border border-gold-subtle py-3 font-heading text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Voltar
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={(step === 1 && !formData.manto) || (step === 2 && !formData.tamanho)}
                  className="flex-1 rounded-full bg-gradient-gold py-3 font-heading text-xs font-bold uppercase tracking-wider text-primary-foreground disabled:opacity-50"
                >
                  Próximo
                </button>
              ) : (
                <button
                  onClick={handleWhatsApp}
                  className="flex-1 rounded-full bg-[#25D366] py-3 font-heading text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                >
                  Solicitar Manto via WhatsApp
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RequestForm;