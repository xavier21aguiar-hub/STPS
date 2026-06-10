import { Navigate, Route, Routes } from "react-router-dom";
import { AuthLayout } from "../layouts/AuthLayout";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { AppointmentPage } from "../pages/AppointmentPage";
import { CertificatesPage } from "../pages/CertificatesPage";
import { CourseDetailPage } from "../pages/CourseDetailPage";
import { CoursesPage } from "../pages/CoursesPage";
import { DashboardHomePage } from "../pages/DashboardHomePage";
import { EditProfilePage } from "../pages/EditProfilePage";
import { EnrollmentSuccessPage } from "../pages/EnrollmentSuccessPage";
import { EnrollmentsPage } from "../pages/EnrollmentsPage";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage";
import { HelpPage } from "../pages/HelpPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { PaymentStatusPage } from "../pages/PaymentStatusPage";
import { PaymentsPage } from "../pages/PaymentsPage";
import { ProfilePage } from "../pages/ProfilePage";
import { RegisterPage } from "../pages/RegisterPage";
import { RegisterPaymentPage } from "../pages/RegisterPaymentPage";
import { UploadReceiptPage } from "../pages/UploadReceiptPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/recuperar-contrasena" element={<ForgotPasswordPage />} />
      </Route>
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<DashboardHomePage />} />
        <Route path="perfil" element={<ProfilePage />} />
        <Route path="perfil/editar" element={<EditProfilePage />} />
        <Route path="cursos" element={<CoursesPage />} />
        <Route path="cursos/:courseId" element={<CourseDetailPage />} />
        <Route path="cursos/:courseId/exito" element={<EnrollmentSuccessPage />} />
        <Route path="mis-inscripciones" element={<EnrollmentsPage />} />
        <Route path="mis-inscripciones/:enrollmentId/cita" element={<AppointmentPage />} />
        <Route path="pagos" element={<PaymentsPage />} />
        <Route path="pagos/registrar" element={<RegisterPaymentPage />} />
        <Route path="pagos/comprobante" element={<UploadReceiptPage />} />
        <Route path="pagos/estado" element={<PaymentStatusPage />} />
        <Route path="constancias" element={<CertificatesPage />} />
        <Route path="ayuda" element={<HelpPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
