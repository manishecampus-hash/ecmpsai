export interface FormCourseOption {
  id: string;
  label: string;
  value: string;
}

export async function fetchFormCourseOptions(): Promise<FormCourseOption[]> {
  try {
    const res = await fetch("/api/root-courses/form-options");
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.courses) ? data.courses : [];
  } catch {
    return [];
  }
}

export function getUtmParams() {
  if (typeof window === "undefined") {
    return { utm_source: "", utm_medium: "", utm_campaign: "" };
  }
  const params = new URLSearchParams(window.location.search);
  const src = params.get("utm_source");
  const med = params.get("utm_medium");
  const cmp = params.get("utm_campaign");

  if (src) sessionStorage.setItem("utm_source", src);
  if (med) sessionStorage.setItem("utm_medium", med);
  if (cmp) sessionStorage.setItem("utm_campaign", cmp);

  return {
    utm_source: src || sessionStorage.getItem("utm_source") || "",
    utm_medium: med || sessionStorage.getItem("utm_medium") || "",
    utm_campaign: cmp || sessionStorage.getItem("utm_campaign") || "",
  };
}

export async function submitSignupLeadToCrm(payload: {
  name: string;
  email: string;
  phone: string;
  course: string;
  state: string;
}) {
  try {
    const { utm_source, utm_medium, utm_campaign } = getUtmParams();

    const digits = (payload.phone || "").replace(/\D/g, "");
    const newNumber = digits.startsWith("91") ? digits.slice(2) : digits;

    const leadFormData = new FormData();
    leadFormData.append("full_name", payload.name.trim());
    leadFormData.append("email", payload.email.trim());
    leadFormData.append("country_code", "+91");
    leadFormData.append("phone", newNumber);
    leadFormData.append("course", payload.course);
    leadFormData.append("state", payload.state);
    leadFormData.append("no_of_users", "0");
    leadFormData.append("source", "ECAMPUS OTP VERIFIED");
    leadFormData.append("campaign_name", utm_campaign);
    leadFormData.append("medium", utm_medium);
    leadFormData.append("utm_source", utm_source);

    const response = await fetch("https://bls.ecampuscrm.com/api/form/leads", {
      method: "POST",
      body: leadFormData,
    });

    const result = await response.json().catch(() => null);
    console.log("CRM Lead Success:", result);
    return result;
  } catch (err) {
    console.error("CRM Lead Submission failed:", err);
    return null;
  }
}

