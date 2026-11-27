import { Trans } from 'react-i18next';

export function ServiceInfoLink() {
  return (
    <footer className="row-start-3 self-end pt-4 text-center text-xs text-[#4A697A]">
      <Trans
        i18nKey="auth.serviceInfo"
        components={{
          siteLink: (
            <a
              href="https://landing-page-foll.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#16333F] underline underline-offset-2"
            />
          ),
        }}
      />
    </footer>
  );
}
