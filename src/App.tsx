/* Developed by FireSeed - Fueling Innovation */
import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DocsLayout } from './layouts/DocsLayout';
import { Skeleton } from './components/Skeleton';

// Primeros Pasos (OverviewDocs eagerly loaded o lazy; todas con code-splitting)
const OverviewDocs = lazy(() => import('./docs/OverviewDocs').then((m) => ({ default: m.OverviewDocs })));
const InstallationDocs = lazy(() => import('./docs/InstallationDocs').then((m) => ({ default: m.InstallationDocs })));
const UsageDocs = lazy(() => import('./docs/UsageDocs').then((m) => ({ default: m.UsageDocs })));
const ThemeDocs = lazy(() => import('./docs/ThemeDocs').then((m) => ({ default: m.ThemeDocs })));
const MotionDocs = lazy(() => import('./docs/MotionDocs').then((m) => ({ default: m.MotionDocs })));

// Átomos
const ButtonDocs = lazy(() => import('./docs/ButtonDocs').then((m) => ({ default: m.ButtonDocs })));
const BadgeDocs = lazy(() => import('./docs/BadgeDocs').then((m) => ({ default: m.BadgeDocs })));
const ChatBubbleDocs = lazy(() => import('./docs/ChatBubbleDocs').then((m) => ({ default: m.ChatBubbleDocs })));
const ChatInputDocs = lazy(() => import('./docs/ChatInputDocs').then((m) => ({ default: m.ChatInputDocs })));
const TypingIndicatorDocs = lazy(() => import('./docs/TypingIndicatorDocs').then((m) => ({ default: m.TypingIndicatorDocs })));
const InputFieldDocs = lazy(() => import('./docs/InputFieldDocs').then((m) => ({ default: m.InputFieldDocs })));
const SelectFieldDocs = lazy(() => import('./docs/SelectFieldDocs').then((m) => ({ default: m.SelectFieldDocs })));
const CheckboxDocs = lazy(() => import('./docs/CheckboxDocs').then((m) => ({ default: m.CheckboxDocs })));
const RadioDocs = lazy(() => import('./docs/RadioDocs').then((m) => ({ default: m.RadioDocs })));
const AvatarDocs = lazy(() => import('./docs/AvatarDocs').then((m) => ({ default: m.AvatarDocs })));
const TooltipDocs = lazy(() => import('./docs/TooltipDocs').then((m) => ({ default: m.TooltipDocs })));
const TextareaDocs = lazy(() => import('./docs/TextareaDocs').then((m) => ({ default: m.TextareaDocs })));
const SliderDocs = lazy(() => import('./docs/SliderDocs').then((m) => ({ default: m.SliderDocs })));
const SeparatorDocs = lazy(() => import('./docs/SeparatorDocs').then((m) => ({ default: m.SeparatorDocs })));
const SkeletonDocs = lazy(() => import('./docs/SkeletonDocs').then((m) => ({ default: m.SkeletonDocs })));
const SwitchDocs = lazy(() => import('./docs/SwitchDocs').then((m) => ({ default: m.SwitchDocs })));
const InlineCodeDocs = lazy(() => import('./docs/InlineCodeDocs').then((m) => ({ default: m.InlineCodeDocs })));
const StepBadgeDocs = lazy(() => import('./docs/StepBadgeDocs').then((m) => ({ default: m.StepBadgeDocs })));

// Moléculas
const FeedbackButtonDocs = lazy(() => import('./docs/FeedbackButtonDocs').then((m) => ({ default: m.FeedbackButtonDocs })));
const ModalDocs = lazy(() => import('./docs/ModalDocs').then((m) => ({ default: m.ModalDocs })));
const ConfirmModalDocs = lazy(() => import('./docs/ConfirmModalDocs').then((m) => ({ default: m.ConfirmModalDocs })));
const CalendarDocs = lazy(() => import('./docs/CalendarDocs').then((m) => ({ default: m.CalendarDocs })));
const DatePickerDocs = lazy(() => import('./docs/DatePickerDocs').then((m) => ({ default: m.DatePickerDocs })));
const DropdownMenuDocs = lazy(() => import('./docs/DropdownMenuDocs').then((m) => ({ default: m.DropdownMenuDocs })));
const MultiSelectDocs = lazy(() => import('./docs/MultiSelectDocs').then((m) => ({ default: m.MultiSelectDocs })));
const TabsDocs = lazy(() => import('./docs/TabsDocs').then((m) => ({ default: m.TabsDocs })));
const BreadcrumbDocs = lazy(() => import('./docs/BreadcrumbDocs').then((m) => ({ default: m.BreadcrumbDocs })));
const PaginationDocs = lazy(() => import('./docs/PaginationDocs').then((m) => ({ default: m.PaginationDocs })));
const StepperDocs = lazy(() => import('./docs/StepperDocs').then((m) => ({ default: m.StepperDocs })));
const PasswordRequirementsDocs = lazy(() => import('./docs/PasswordRequirementsDocs').then((m) => ({ default: m.PasswordRequirementsDocs })));
const StarRatingDocs = lazy(() => import('./docs/StarRatingDocs').then((m) => ({ default: m.StarRatingDocs })));
const AccordionDocs = lazy(() => import('./docs/AccordionDocs').then((m) => ({ default: m.AccordionDocs })));
const StatCardDocs = lazy(() => import('./docs/StatCardDocs').then((m) => ({ default: m.StatCardDocs })));
const EmptyStateDocs = lazy(() => import('./docs/EmptyStateDocs').then((m) => ({ default: m.EmptyStateDocs })));
const PrivacySpoilerDocs = lazy(() => import('./docs/PrivacySpoilerDocs').then((m) => ({ default: m.PrivacySpoilerDocs })));

// Organismos
const ChatDocs = lazy(() => import('./docs/ChatDocs').then((m) => ({ default: m.ChatDocs })));
const TableDocs = lazy(() => import('./docs/TableDocs').then((m) => ({ default: m.TableDocs })));
const DrawerDocs = lazy(() => import('./docs/DrawerDocs').then((m) => ({ default: m.DrawerDocs })));
const CardDocs = lazy(() => import('./docs/CardDocs').then((m) => ({ default: m.CardDocs })));
const CalloutDocs = lazy(() => import('./docs/CalloutDocs').then((m) => ({ default: m.CalloutDocs })));
const SidebarDocs = lazy(() => import('./docs/SidebarDocs').then((m) => ({ default: m.SidebarDocs })));
const AnimateInDocs = lazy(() => import('./docs/AnimateInDocs').then((m) => ({ default: m.AnimateInDocs })));
const CodeBlockDocs = lazy(() => import('./docs/CodeBlockDocs').then((m) => ({ default: m.CodeBlockDocs })));

function DocPageFallback() {
  return (
    <div className="space-y-6 py-4" aria-busy="true" aria-label="Cargando documentación">
      <Skeleton variant="rounded" width={180} height={26} />
      <Skeleton variant="rounded" width="60%" height={44} />
      <Skeleton variant="text" width="90%" height={18} />
      <Skeleton variant="card" width="100%" height={240} />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Redirigir la raíz a la Introducción General */}
        <Route path="/" element={<Navigate to="/docs/overview" replace />} />

        {/* Layout central de Documentación */}
        <Route
          path="/docs/*"
          element={
            <DocsLayout>
              <Suspense fallback={<DocPageFallback />}>
                <Routes>
                  {/* Primeros Pasos */}
                  <Route path="overview" element={<OverviewDocs />} />
                  <Route path="installation" element={<InstallationDocs />} />
                  <Route path="usage" element={<UsageDocs />} />
                  <Route path="theme" element={<ThemeDocs />} />
                  <Route path="motion" element={<MotionDocs />} />

                  {/* Átomos */}
                  <Route path="button" element={<ButtonDocs />} />
                  <Route path="badge" element={<BadgeDocs />} />
                  <Route path="chat-bubble" element={<ChatBubbleDocs />} />
                  <Route path="chat-input" element={<ChatInputDocs />} />
                  <Route path="typing-indicator" element={<TypingIndicatorDocs />} />
                  <Route path="input-field" element={<InputFieldDocs />} />
                  <Route path="select-field" element={<SelectFieldDocs />} />
                  <Route path="checkbox" element={<CheckboxDocs />} />
                  <Route path="radio" element={<RadioDocs />} />
                  <Route path="avatar" element={<AvatarDocs />} />
                  <Route path="tooltip" element={<TooltipDocs />} />
                  <Route path="textarea" element={<TextareaDocs />} />
                  <Route path="slider" element={<SliderDocs />} />
                  <Route path="separator" element={<SeparatorDocs />} />
                  <Route path="skeleton" element={<SkeletonDocs />} />
                  <Route path="switch" element={<SwitchDocs />} />
                  <Route path="inline-code" element={<InlineCodeDocs />} />
                  <Route path="step-badge" element={<StepBadgeDocs />} />

                  {/* Moléculas */}
                  <Route path="feedback-button" element={<FeedbackButtonDocs />} />
                  <Route path="modal" element={<ModalDocs />} />
                  <Route path="confirm-modal" element={<ConfirmModalDocs />} />
                  <Route path="calendar" element={<CalendarDocs />} />
                  <Route path="date-picker" element={<DatePickerDocs />} />
                  <Route path="dropdown-menu" element={<DropdownMenuDocs />} />
                  <Route path="multiselect" element={<MultiSelectDocs />} />
                  <Route path="multi-select" element={<Navigate to="/docs/multiselect" replace />} />
                  <Route path="tabs" element={<TabsDocs />} />
                  <Route path="breadcrumb" element={<BreadcrumbDocs />} />
                  <Route path="pagination" element={<PaginationDocs />} />
                  <Route path="stepper" element={<StepperDocs />} />
                  <Route path="password-requirements" element={<PasswordRequirementsDocs />} />
                  <Route path="star-rating" element={<StarRatingDocs />} />
                  <Route path="accordion" element={<AccordionDocs />} />
                  <Route path="stat-card" element={<StatCardDocs />} />
                  <Route path="empty-state" element={<EmptyStateDocs />} />
                  <Route path="privacy-spoiler" element={<PrivacySpoilerDocs />} />

                  {/* Organismos */}
                  <Route path="chat" element={<ChatDocs />} />
                  <Route path="table" element={<TableDocs />} />
                  <Route path="drawer" element={<DrawerDocs />} />
                  <Route path="card" element={<CardDocs />} />
                  <Route path="callout" element={<CalloutDocs />} />
                  <Route path="sidebar" element={<SidebarDocs />} />
                  <Route path="animate-in" element={<AnimateInDocs />} />
                  <Route path="code-block" element={<CodeBlockDocs />} />
                  <Route path="*" element={<Navigate to="/docs/overview" replace />} />
                </Routes>
              </Suspense>
            </DocsLayout>
          }
        />
        <Route path="*" element={<Navigate to="/docs/overview" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
