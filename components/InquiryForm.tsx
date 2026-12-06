'use client';

import { useState } from 'react';
import { rooms, trips } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function InquiryForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <p className="okline">
          {ar
            ? 'شكراً. هذا نموذج تجريبي ولا يرسل شيئاً فعلياً. الفندق الحقيقي سيرد بالتوفر والسعر.'
            : 'Thank you. This is a sample form and nothing was sent. A real hotel would reply with availability and a price.'}
        </p>
      ) : null}

      <div className="formgrid">
        <div className="field">
          <label htmlFor="name">{ar ? 'الاسم بالكامل' : 'Full name'}</label>
          <input id="name" name="name" type="text" required placeholder={ar ? 'اسمك' : 'Your name'} />
        </div>
        <div className="field">
          <label htmlFor="email">{ar ? 'البريد الإلكتروني' : 'Email'}</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="arrive">{ar ? 'تاريخ الوصول' : 'Arrival'}</label>
          <input id="arrive" name="arrive" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="depart">{ar ? 'تاريخ المغادرة' : 'Departure'}</label>
          <input id="depart" name="depart" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="room">{ar ? 'الغرفة' : 'Room'}</label>
          <select id="room" name="room" defaultValue="">
            <option value="">{ar ? 'اختر' : 'Select'}</option>
            {rooms.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.title[locale]}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="package">{ar ? 'رحلة من مكتب الرحلات' : 'Trip desk package'}</label>
          <select id="package" name="package" defaultValue="">
            <option value="">{ar ? 'بدون، غرفة فقط' : 'None, room only'}</option>
            {trips.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title[locale]}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="guests">{ar ? 'عدد النزلاء' : 'Guests'}</label>
          <select id="guests" name="guests" defaultValue="2">
            {['1', '2', '3', '4'].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="phone">{ar ? 'الهاتف (اختياري)' : 'Phone (optional)'}</label>
          <input id="phone" name="phone" type="tel" placeholder="+20 ..." />
        </div>
        <div className="field full">
          <label htmlFor="note">{ar ? 'طلبات خاصة' : 'Requests'}</label>
          <textarea
            id="note"
            name="note"
            placeholder={ar ? 'مطار، سرير إضافي، وصول متأخر...' : 'Airport pickup, extra bed, late arrival...'}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginTop: 28, flexWrap: 'wrap' }}>
        <button className="btn" type="submit">
          {ar ? 'أرسل الاستفسار' : 'Send inquiry'}
        </button>
        <p className="formnote" style={{ margin: 0 }}>
          {ar ? 'نموذج تجريبي. لا يرسل ولا يخصم شيئاً.' : 'Sample form. It sends nothing and charges nothing.'}
        </p>
      </div>
    </form>
  );
}
