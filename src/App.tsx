/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Send } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-blue-600 text-white py-8 shadow-md">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">میاں فیاض اللہ</h1>
          <p className="text-blue-100 mt-2">ذاتی پورٹ فولیو</p>
        </div>
      </header>

      {/* Introduction */}
      <main className="container mx-auto px-4 py-12">
        <section className="bg-white p-8 rounded-lg shadow-sm max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">تعارف</h2>
          <p className="text-gray-600 leading-relaxed">
            خوش آمدید! میرا نام میاں فیاض اللہ ہے۔ میں ایک پرجوش پروفیشنل ہوں جو ٹیکنالوجی اور تخلیقی کاموں میں دلچسپی رکھتا ہوں۔ یہ میرا ذاتی پورٹ فولیو صفحہ ہے جہاں میں اپنے کام اور مہارتوں کا اظہار کرتا ہوں۔
          </p>
        </section>
      </main>

      {/* Contact Form */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-white p-8 rounded-lg shadow-sm max-w-lg mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Mail className="w-6 h-6 text-blue-600" /> رابطہ کریں
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">نام</label>
              <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">ای میل</label>
              <input type="email" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">پیغام</label>
              <textarea className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" rows={4}></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2">
              <Send className="w-4 h-4" /> بھیجیں
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
