import { Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PasswordVisibilityButtonProps {
  visible: boolean;
  onToggle: () => void;
}

export function PasswordVisibilityButton({ visible, onToggle }: PasswordVisibilityButtonProps) {
  const { t } = useTranslation();
  const Icon = visible ? EyeOff : Eye;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={t(visible ? 'auth.hidePassword' : 'auth.showPassword')}
      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-lg text-[#4A697A] hover:text-[#16333F] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#16333F]"
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
