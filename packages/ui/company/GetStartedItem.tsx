import {
  ArrowsPointingInIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import {
  DocumentTextIcon,
  AcademicCapIcon,
  ArrowUpTrayIcon,
  HandRaisedIcon,
  EyeIcon,
  HomeIcon,
  BanknotesIcon,
  ArrowsRightLeftIcon,
  BriefcaseIcon,
  BuildingOffice2Icon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";

const iconMap = {
  applicationIcon: DocumentTextIcon,
  loanEducationIcon: AcademicCapIcon,
  uploadDocumentIcon: ArrowUpTrayIcon,
  peaceHand: HandRaisedIcon,
  reviewIcon: EyeIcon,
  consolidationIcon: ArrowsPointingInIcon,
  creditCardIcon: CreditCardIcon,
  homeIcon: HomeIcon,
  downPaymentIcon: BanknotesIcon,
  buyBeforeSellIcon: ArrowsRightLeftIcon,
  selfEmployedIcon: BriefcaseIcon,
  investmentIcon: BuildingOffice2Icon,
  refinanceIcon: ArrowPathIcon,
} as const;

/** Ported from 1stclassnextjs/src/app/components/GetStartedItem.js */
export function GetStartedItem({
  iconName,
  title,
  description,
  href,
}: {
  iconName: keyof typeof iconMap;
  title: string;
  description: string;
  /** when set, the whole card links here and shows "Learn more" */
  href?: string;
}) {
  const Icon = iconMap[iconName] || DocumentTextIcon;
  const body = (
    <>
      <div className="absolute top-[-32px] left-4 h-16 w-16 bg-[#f5bb54] flex items-center justify-center rounded-md">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-left text-xl font-semibold mb-2">{title}</h3>
      <p className="text-left text-base">{description}</p>
      {href && (
        <p className="mt-4 text-left font-semibold text-[#004e82] group-hover:underline">
          Learn more <span aria-hidden="true">→</span>
        </p>
      )}
    </>
  );
  const cls =
    "relative block p-4 lg:p-12 pt-12 lg:pt-20 text-center rounded-lg bg-white mx-[8%] mt-8 shadow-[0_8px_16px_rgba(145,149,157,0.3)]";
  return href ? (
    <a href={href} className={`group ${cls} transition-shadow hover:shadow-[0_12px_24px_rgba(145,149,157,0.45)]`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
