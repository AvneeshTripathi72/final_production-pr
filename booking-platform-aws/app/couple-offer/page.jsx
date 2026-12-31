import CoupleOfferForm from '@/app/components/campaign/CoupleOfferForm';

export const metadata = {
  title: 'Feb Special Couple Offer | Extra 20% OFF + 1 Free Dedicated Song | Magnevents',
  description:
    'Book a live singer, guitarist, violinist, or DJ for your February couple celebration, wedding, proposal, or anniversary. Use code COUPLE20 for extra 20% OFF + 1 free dedicated song.',
  alternates: {
    canonical: 'https://www.magnevents.in/couple-offer',
  },
};

export default function CoupleOfferPage() {
  return (
    <main
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '56px 16px 72px',
        background: 'linear-gradient(180deg, #FFF0F5 0%, #FFE4EE 45%, #FFFFFF 100%)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '540px', marginBottom: '24px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#FFFFFF',
            border: '1px solid #F8BBD0',
            color: '#C2185B',
            fontSize: '12px',
            fontWeight: 700,
            padding: '6px 14px',
            borderRadius: '999px',
            marginBottom: '14px',
            boxShadow: '0 4px 12px rgba(233, 30, 99, 0.1)',
          }}
        >
          <span>💕</span>
          <span>February Couple Special</span>
        </div>
        <h1
          style={{
            margin: '0 0 10px',
            fontSize: 'clamp(1.7rem, 4vw, 2.35rem)',
            fontWeight: 800,
            color: '#2D1420',
            lineHeight: 1.2,
          }}
        >
          Feb Special <span style={{ color: '#C2185B' }}>Couple Offer</span>
        </h1>
        <p style={{ margin: 0, fontSize: '14.5px', color: '#5C3B49', lineHeight: 1.55 }}>
          Lock your February date with just your phone number and event date to unlock{' '}
          <strong style={{ color: '#C2185B' }}>Extra 20% OFF + 1 Complimentary Dedicated Song</strong>{' '}
          performed just for you.
        </p>
      </div>

      <CoupleOfferForm />
    </main>
  );
}
