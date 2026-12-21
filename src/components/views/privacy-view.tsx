"use client";

import { Lock, ShieldCheck } from "lucide-react";
import { CLINIC } from "@/lib/site-config";
import { useApp } from "@/components/providers/app-provider";

export function PrivacyView() {
  const { isAr } = useApp();

  return (
    <div className="mx-auto max-w-[860px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[var(--forest)]/10 px-3 py-1 text-xs font-semibold text-[var(--forest)]">
          <ShieldCheck className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
          <span>{isAr ? "حماية البيانات الطبية" : "Data Protection Standard"}</span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-[var(--forest)] sm:text-5xl">
          {isAr
            ? "سياسة الخصوصية وحماية البيانات"
            : "Privacy & Encrypted Data Protection Policy"}
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          {isAr
            ? `آخر تحديث: ${CLINIC.policyUpdatedAr} — متوافقة مع قانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020.`
            : `Last updated: ${CLINIC.policyUpdatedEn} — aligned with Egyptian Personal Data Protection Law No. 151 of 2020.`}
        </p>
      </div>

      <div className="space-y-6 rounded-[2rem] border border-[var(--border-color)] bg-[var(--surface)] p-7 text-sm leading-7 text-[var(--fg)] shadow-sm sm:p-10 sm:text-[15px]">
        <section>
          <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-[var(--forest)]">
            <Lock className="h-5 w-5 text-[var(--teal)]" aria-hidden="true" />
            <span>{isAr ? "1. حماية بيانات المرضى وتشفيرها" : "1. Encryption & Record Security"}</span>
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            {isAr
              ? "يتم تصميم منظومة الحجوزات لحماية بياناتك الشخصية باستخدام تشفير AES-256-GCM لطبقة التطبيق مع فهرسة آمنة HMAC-SHA-256 للبحث عن حالة الحجز دون كشف بيانات المرضى الآخرين."
              : "Patient booking records are architected with application-layer AES-256-GCM encryption and HMAC-SHA-256 blind-index lookup so booking status checks never expose another patient's details."}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[var(--forest)]">
            {isAr ? "2. البيانات التي نجمعها" : "2. Information We Collect"}
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            {isAr
              ? "نجمع فقط البيانات الضرورية لتأكيد وتنسيق موعدك الطبي: الاسم، رقم الموبايل، البريد الإلكتروني الاختياري، العلاج المختار، والملاحظات التي تختار إضافتها."
              : "We collect only the minimum details needed to schedule and confirm your visit: full name, mobile number, optional email address, chosen treatment, selected teeth, and any notes you provide."}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[var(--forest)]">
            {isAr ? "3. موافقة نشر الصور الإكلينيكية" : "3. Clinical Photography Consent"}
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            {isAr
              ? "لا يتم نشر أي صورة قبل وبعد لأي مريض إلا بعد موافقة صريحة وموقعة من المريض، مع إمكانية سحب الموافقة في أي وقت."
              : "No patient before-and-after photography is ever published without explicit written patient consent, and consent may be withdrawn at any time upon request."}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[var(--forest)]">
            {isAr ? "4. التخزين المحلي (Demo Booking Mode)" : "4. Local Storage Notice"}
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            {isAr
              ? "في نسخة العرض الحالية، تُحفظ الحجوزات التجريبية محليًا في متصفحك لتجربة خطوات الحجز ومتابعة الحالة فورًا دون إرسال بيانات طبية حساسة لخادم خارجي."
              : "In this standalone frontend deployment, booking lookups are saved locally in your browser so you can test the 5-step reservation and status flow safely without transmitting data to third-party servers."}
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[var(--forest)]">
            {isAr ? "5. التواصل بخصوص الخصوصية" : "5. Contact Regarding Your Data"}
          </h2>
          <p className="mt-2 text-[var(--muted)]">
            {isAr ? "لأي طلب تعديل أو حذف بيانات تواصل معنا على: " : "For data access, correction, or deletion requests, contact us at: "}
            <a href={CLINIC.emailHref} className="font-semibold text-[var(--teal)] hover:underline">
              {CLINIC.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
