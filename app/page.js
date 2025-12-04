'use client'

import React, { useState } from 'react';
import { Calendar, Copy, Download, ExternalLink, MapPin, Clock, FileText, Check, Code, Mail } from 'lucide-react';

export default function CalendarLinkGenerator() {
  // --- FUNCIONES AUXILIARES DE INICIALIZACIÓN ---

  const pad = (num) => (num < 10 ? '0' : '') + num;

  const toLocalISOString = (date) => {
    if (!date || isNaN(date.getTime())) return '';

    return (
      date.getFullYear() +
      '-' +
      pad(date.getMonth() + 1) +
      '-' +
      pad(date.getDate()) +
      'T' +
      pad(date.getHours()) +
      ':' +
      pad(date.getMinutes())
    );
  };

  const getInitialDate = (minutesOffset = 0) => {
    const date = new Date();
    date.setMinutes(date.getMinutes() + minutesOffset);
    return date;
  };

  // --- ESTADO INICIAL ---
  const [formData, setFormData] = useState({
    title: 'Webinar: Estrategias de E-commerce 2025',
    description: 'Únete a nosotros para descubrir las nuevas tendencias.\n\nLink de acceso: https://ejemplo.com/live',
    location: 'https://ejemplo.com/live',
    startDate: toLocalISOString(getInitialDate(30)),
    endDate: toLocalISOString(getInitialDate(90)),
    icsUrl: '' // URL del archivo ICS alojado para el botón de Apple
  });

  const [copiedGoogle, setCopiedGoogle] = useState(false);
  const [copiedOutlook, setCopiedOutlook] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // --- LÓGICA DE GENERACIÓN ---
  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
  };

  const generateGoogleUrl = () => {
    if (!formData.startDate || !formData.endDate) return '#';

    const sDate = new Date(formData.startDate);
    const eDate = new Date(formData.endDate);
    if (isNaN(sDate.getTime()) || isNaN(eDate.getTime())) return '#';

    const start = formatTime(formData.startDate);
    const end = formatTime(formData.endDate);
    
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: formData.title,
      dates: `${start}/${end}`,
      details: formData.description,
      location: formData.location,
    });
    
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const generateOutlookUrl = () => {
    if (!formData.startDate || !formData.endDate) return '#';

    const sDate = new Date(formData.startDate);
    const eDate = new Date(formData.endDate);
    if (isNaN(sDate.getTime()) || isNaN(eDate.getTime())) return '#';

    const start = sDate.toISOString();
    const end = eDate.toISOString();

    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      startdt: start,
      enddt: end,
      subject: formData.title,
      body: formData.description,
      location: formData.location
    });

    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  };

  // Generador de HTML para Email con LOGOS
  const generateEmailHtml = () => {
    const googleLink = generateGoogleUrl();
    const outlookLink = generateOutlookUrl();
    const icsLink = formData.icsUrl.trim() || '#';

    // URLs de iconos ALTAMENTE ESTABLES (Mezcla de Icons8 y Wikimedia sin caracteres especiales)
    const iconGoogle = "https://img.icons8.com/color/48/google-calendar--v2.png";
    const iconOutlook = "https://img.icons8.com/color/48/microsoft-outlook-2019.png"; 
    // Usamos Wikimedia Commons para Apple (muy estable) pero una versión limpia sin caracteres raros
    const iconApple = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/40px-Apple_logo_black.svg.png";

    // Estilos inline optimizados para clientes de correo (Outlook Desktop, Gmail, Yahoo)
    return `
<!-- Botones de Calendario -->
<div style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
  <p style="margin-bottom: 20px; color: #555; font-size: 15px; font-weight: 900;">Agendar en mi calendario:</p>
  
  <!-- Google Calendar -->
  <a href="${googleLink}" target="_blank" style="text-decoration: none; display: inline-block; margin: 5px;">
    <span style="background-color: #ffffff; color: #333333; padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 600; border: 1px solid #e0e0e0; display: inline-flex; align-items: center; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
      <img src="${iconGoogle}" width="20" height="20" alt="Google" style="vertical-align: middle; margin-right: 8px;" />
      <span style="vertical-align: middle;">Google</span>
    </span>
  </a>
  <!-- Outlook Web -->
  <a href="${outlookLink}" target="_blank" style="text-decoration: none; display: inline-block; margin: 5px;">
    <span style="background-color: #ffffff; color: #333333; padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 600; border: 1px solid #e0e0e0; display: inline-flex; align-items: center; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
      <img src="${iconOutlook}" width="20" height="20" alt="Outlook" style="vertical-align: middle; margin-right: 8px;" />
      <span style="vertical-align: middle;">Outlook</span>
    </span>
  </a>
  <!-- Apple / Outlook Desktop (ICS) -->
  ${formData.icsUrl.trim() ? `
  <a href="${icsLink}" style="text-decoration: none; display: inline-block; margin: 5px;">
    <span style="background-color: #ffffff; color: #333333; padding: 8px 16px; border-radius: 6px; font-size: 14px; font-weight: 600; border: 1px solid #e0e0e0; display: inline-flex; align-items: center; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
      <img src="${iconApple}" width="18" height="18" alt="Apple" style="vertical-align: middle; margin-right: 8px;" />
      <span style="vertical-align: middle;">Apple / ICS</span>
    </span>
  </a>
  ` : ''}
</div>
<!-- Fin Botones de Calendario -->`.trim();
  };

  const downloadICS = () => {
    if (!formData.startDate || !formData.endDate) return;

    const start = formatTime(formData.startDate);
    const end = formatTime(formData.endDate);
    const now = formatTime(new Date().toISOString());

    if (!start || !end) return;

    const escapedDesc = formData.description
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//WebinarGenerator//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `DTSTAMP:${now}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${formData.title}`,
      `DESCRIPTION:${escapedDesc}`,
      `LOCATION:${formData.location}`,
      `URL:${formData.location}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'evento_webinar.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyToClipboard = (text, type) => {
    if (!text || text === '#') return;

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        if (type === 'google') setCopiedGoogle(true);
        else if (type === 'outlook') setCopiedOutlook(true);
        else if (type === 'html') setCopiedHtml(true);
        
        setTimeout(() => {
          setCopiedGoogle(false);
          setCopiedOutlook(false);
          setCopiedHtml(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Error al copiar:', err);
    }

    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-2 tracking-tight">
            Generador de Eventos de Calendario
          </h1>
          <p className="text-lg text-gray-600">
            Crea links universales para tus webinars y emails
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUMNA IZQUIERDA: FORMULARIO (5 columnas) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-6 border-b pb-4 border-gray-100">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Detalles del Evento</h2>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Título del Evento</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder="Ej: Masterclass de Marketing"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Inicio</label>
                    <input
                      type="datetime-local"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Fin</label>
                    <input
                      type="datetime-local"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Link del Webinar / Ubicación</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="https://zoom.us/..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                    placeholder="Detalles importantes..."
                  />
                </div>
              </div>
            </div>
            {/* Configuración Adicional Email */}
            <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Mail className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-indigo-900">Configuración para Email</h3>
              </div>
              <p className="text-sm text-indigo-800 mb-3">
                Para que el botón de <strong>Apple Calendar</strong> funcione en un email, primero descarga el .ics, súbelo a HubSpot/Klaviyo y pega el link aquí:
              </p>
              <input
                type="text"
                name="icsUrl"
                value={formData.icsUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                placeholder="https://tu-hubspot.com/archivos/evento.ics"
              />
            </div>
          </div>

          {/* COLUMNA DERECHA: RESULTADOS (7 columnas) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Botones Individuales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Google */}
              <div className="bg-white p-4 rounded-xl shadow border border-gray-100 flex flex-col justify-between h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">G</div>
                  <span className="font-bold text-gray-700">Google Calendar</span>
                </div>
                <div className="flex gap-2 mt-auto">
                  <a href={generateGoogleUrl()} target="_blank" rel="noreferrer" className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium py-2 rounded text-center transition">Probar</a>
                  <button onClick={() => copyToClipboard(generateGoogleUrl(), 'google')} className="p-2 border border-gray-300 rounded hover:bg-gray-50 hover:border-gray-400 text-gray-600 transition-colors">
                    {copiedGoogle ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {/* Outlook */}
              <div className="bg-white p-4 rounded-xl shadow border border-gray-100 flex flex-col justify-between h-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">O</div>
                  <span className="font-bold text-gray-700">Outlook Web</span>
                </div>
                <div className="flex gap-2 mt-auto">
                  <a href={generateOutlookUrl()} target="_blank" rel="noreferrer" className="flex-1 bg-sky-50 hover:bg-sky-100 text-sky-700 text-sm font-medium py-2 rounded text-center transition">Probar</a>
                  <button onClick={() => copyToClipboard(generateOutlookUrl(), 'outlook')} className="p-2 border border-gray-300 rounded hover:bg-gray-50 hover:border-gray-400 text-gray-600 transition-colors">
                    {copiedOutlook ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Bloque ICS Descarga */}
            <div className="bg-gray-800 text-white p-4 rounded-xl shadow flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">Archivo .ICS (Paso 1)</h3>
                <p className="text-xs text-gray-400">Descárgalo y súbelo a tu plataforma de email.</p>
              </div>
              <button 
                onClick={downloadICS}
                disabled={!formData.startDate}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Descargar
              </button>
            </div>

            {/* SECCIÓN NUEVA: GENERADOR HTML EMAIL */}
            <div className="bg-white rounded-2xl shadow-xl border-2 border-indigo-100 overflow-hidden">
              <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-100 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-indigo-900">HTML para Email (Con Logos)</h3>
                </div>
                <button 
                  onClick={() => copyToClipboard(generateEmailHtml(), 'html')}
                  className="text-xs bg-white border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-md font-medium hover:bg-indigo-50 flex items-center gap-1 transition-colors"
                >
                  {copiedHtml ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedHtml ? 'Copiado' : 'Copiar Código'}
                </button>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Vista Previa */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Vista Previa</h4>
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center min-h-[160px]">
                    <div dangerouslySetInnerHTML={{ __html: generateEmailHtml() }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    Así se verán en tu email. Fondo blanco y logos oficiales.
                  </p>
                </div>
                {/* Código */}
                <div className="flex flex-col h-full">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Código HTML</h4>
                  <div className="relative flex-grow">
                    <textarea 
                      readOnly
                      value={generateEmailHtml()}
                      className="w-full h-full min-h-[160px] p-3 bg-slate-900 text-green-400 font-mono text-xs rounded-lg outline-none resize-none border border-slate-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

