import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, ClipboardCheck, QrCode, Sparkles, ExternalLink, ChevronRight, Calendar, BarChart3, Lock, X, Briefcase } from 'lucide-react';
import { playSound } from '../utils/sound';

export const ModuleCard = ({ module }) => {
  const [pinOpen, setPinOpen] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (pinOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [pinOpen]);

  const renderIcon = () => {
    switch (module.type) {
      case 'shield':
        return <ShieldCheck size={22} strokeWidth={2.2} />;
      case 'store':
        return <ClipboardCheck size={22} strokeWidth={2.2} />;
      case 'calendar':
        return <Calendar size={22} strokeWidth={2.2} />;
      case 'briefcase':
        return <Briefcase size={22} strokeWidth={2.2} />;
      case 'dashboard':
        return <BarChart3 size={22} strokeWidth={2.2} />;
      case 'qr':
        return <QrCode size={22} strokeWidth={2.2} />;
      case 'video':
      case 'media':
        return <Sparkles size={22} strokeWidth={2.2} />;
      default:
        return <ShieldCheck size={22} strokeWidth={2.2} />;
    }
  };

  const handleCardClick = (e) => {
    playSound(950, 0.06, 'triangle', 0.04);
    if (module.pin) {
      e.preventDefault();
      setPinValue('');
      setPinError('');
      setPinOpen(true);
    }
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinValue === module.pin) {
      setPinOpen(false);
      setPinValue('');
      setPinError('');
      if (module.target === '_blank') {
        window.open(module.url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = module.url;
      }
    } else {
      playSound(240, 0.09, 'sawtooth', 0.04);
      setPinError('Clave incorrecta. Intentá nuevamente.');
      setPinValue('');
      inputRef.current?.focus();
    }
  };

  const handlePinChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPinValue(digits);
    if (pinError) setPinError('');
  };

  return (
    <>
      <a 
        href={module.url}
        target={module.target || '_self'}
        rel="noopener noreferrer"
        className="module-card"
        data-id={module.id}
        id={`card-${module.id}`}
        aria-label={`Abrir módulo ${module.title}`}
        onMouseEnter={() => playSound(620, 0.03, 'sine', 0.02)}
        onClick={handleCardClick}
      >
        {/* Imagen de fondo */}
        <div 
          className="module-card-bg"
          style={{ backgroundImage: `url('${module.image}')` }}
        />
        <div className="module-card-overlay" />

        {/* Cabecera de la card */}
        <div className="module-card-header">
          <div 
            className="module-icon-box"
            style={{
              background: module.accentBg,
              borderColor: module.accentBorder,
              color: module.accentColor
            }}
          >
            {renderIcon()}
          </div>

          <div className="module-action-icon" title={module.pin ? 'Acceso protegido con clave' : 'Abrir sistema de sucursales'}>
            {module.pin ? <Lock size={16} /> : <ExternalLink size={16} />}
          </div>
        </div>

        {/* Pie de la card con título y descripción */}
        <div className="module-card-footer">
          <div className="module-info">
            <h3 className="module-title">{module.title}</h3>
            <p className="module-subtitle">{module.subtitle}</p>
          </div>
          <span className="module-chevron" aria-hidden="true">
            <ChevronRight size={22} />
          </span>
        </div>
      </a>

      {pinOpen && (
        <div
          className="pin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`pin-title-${module.id}`}
          onClick={() => setPinOpen(false)}
        >
          <div className="pin-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pin-modal-close"
              onClick={() => setPinOpen(false)}
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            <div className="pin-modal-icon" style={{ background: module.accentBg, borderColor: module.accentBorder, color: module.accentColor }}>
              <Lock size={22} />
            </div>

            <h3 id={`pin-title-${module.id}`} className="pin-modal-title">
              Acceso a {module.title}
            </h3>
            <p className="pin-modal-desc">
              Ingresá la clave numérica de 4 dígitos para continuar.
            </p>

            <form onSubmit={handlePinSubmit} className="pin-modal-form">
              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                pattern="[0-9]{4}"
                maxLength={4}
                autoComplete="off"
                placeholder="••••"
                value={pinValue}
                onChange={handlePinChange}
                className={`pin-modal-input ${pinError ? 'has-error' : ''}`}
                aria-label="Clave numérica de 4 dígitos"
              />
              {pinError && <p className="pin-modal-error">{pinError}</p>}
              <div className="pin-modal-actions">
                <button type="button" className="pin-btn-cancel" onClick={() => setPinOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="pin-btn-submit" disabled={pinValue.length < 4}>
                  Ingresar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
