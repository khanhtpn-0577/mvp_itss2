import type { LandlordContact as LandlordContactType } from '../../types';

interface LandlordContactProps {
  landlord: LandlordContactType;
}

const CONTACT_CONFIG: Record<LandlordContactType['preferredContact'], { label: string; icon: string }> = {
  phone: { label: 'Điện thoại', icon: '📞' },
  zalo: { label: 'Zalo', icon: '💬' },
  facebook: { label: 'Facebook', icon: '📘' },
};

export function LandlordContact({ landlord }: LandlordContactProps) {
  const contact = CONTACT_CONFIG[landlord.preferredContact];

  return (
    <div>
      <div className="detail-card-title">Liên hệ chủ nhà</div>
      <div className="contact-name">👤 {landlord.name}</div>
      <div className="contact-phone">{landlord.phone}</div>
      <div className="contact-method">
        {contact.icon} Liên hệ qua {contact.label}
      </div>
    </div>
  );
}
