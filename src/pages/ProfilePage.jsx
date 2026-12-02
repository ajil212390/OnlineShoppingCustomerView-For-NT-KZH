import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Edit3,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { CUSTOMER_PROFILE, formatInr } from '../data/customerData';

const GUEST_PROFILE = {
  name: 'Guest Account',
  email: 'Not signed in',
  phone: 'Not added',
  address: 'Not added',
};

export default function ProfilePage({
  orders,
  isGuest = false,
  onLogout,
  onSignIn,
}) {
  const initialData = isGuest ? GUEST_PROFILE : CUSTOMER_PROFILE;
  const [profile, setProfile] = useState({ ...initialData });
  const [draft, setDraft] = useState({ ...initialData });
  const [isEditing, setIsEditing] = useState(false);

  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const completedCount = orders.length - pendingOrders.length;
  const outstandingAmount = pendingOrders.reduce(
    (sum, o) => sum + (Number(o.amount) || 0),
    0,
  );

  const handleSave = (e) => {
    e.preventDefault();
    setProfile({ ...draft });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="container">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <h1
          style={{
            fontFamily: "'Space Grotesk', 'Inter', sans-serif",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: -0.5,
            color: '#09090b',
          }}
        >
          My Profile
        </h1>
        <Link to="/" className="btn-continue-pill">
          Continue Shopping
        </Link>
      </div>

      <div className="two-col-cart profile-two-col">
        {/* Left: Account Info + Edit Mode */}
        <form onSubmit={handleSave} className="panel profile-card-pad">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 14,
              paddingBottom: 20,
              borderBottom: '1px solid #f1f5f9',
              marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  background: '#fffbeb',
                  border: '1.5px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <User size={26} color="#09090b" strokeWidth={2} />
              </div>

              <div>
                <h2
                  style={{
                    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#09090b',
                  }}
                >
                  {profile.name}
                </h2>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
                  {profile.email}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {isGuest ? (
                <button
                  type="button"
                  onClick={onSignIn}
                  className="btn-primary-yellow"
                  style={{ padding: '9px 18px', fontSize: 13 }}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </button>
              ) : (
                <>
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => {
                        setDraft({ ...profile });
                        setIsEditing(true);
                      }}
                      className="order-btn-yellow"
                    >
                      <Edit3 size={13} />
                      <span>Edit Profile</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="order-btn order-btn-outline"
                      >
                        <X size={13} />
                        <span>Cancel</span>
                      </button>
                      <button type="submit" className="order-btn-yellow">
                        <Check size={13} />
                        <span>Save</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={onLogout}
                    className="order-btn order-btn-outline"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            style={{
              fontSize: 11.5,
              fontWeight: 800,
              color: '#64748b',
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Account Details
          </div>

          <div className="profile-rows-list">
            <EditableRow
              icon={User}
              label="Business Name"
              value={isEditing ? draft.name : profile.name}
              isEditing={isEditing}
              onChange={(v) => setDraft((d) => ({ ...d, name: v }))}
            />
            <EditableRow
              icon={Mail}
              label="Email Address"
              type="email"
              value={isEditing ? draft.email : profile.email}
              isEditing={isEditing}
              onChange={(v) => setDraft((d) => ({ ...d, email: v }))}
            />
            <EditableRow
              icon={Phone}
              label="Phone Number"
              value={isEditing ? draft.phone : profile.phone}
              isEditing={isEditing}
              onChange={(v) => setDraft((d) => ({ ...d, phone: v }))}
            />
            <EditableRow
              icon={MapPin}
              label="Delivery Address"
              value={isEditing ? draft.address : profile.address}
              isEditing={isEditing}
              onChange={(v) => setDraft((d) => ({ ...d, address: v }))}
              last
            />
          </div>
        </form>

        {/* Right: Clean Outstanding Balance & Order Summary */}
        <div className="panel profile-card-pad">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 14,
              paddingBottom: 18,
              borderBottom: '1px dashed #e2e8f0',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                Outstanding Balance
              </div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#09090b',
                  letterSpacing: -0.7,
                  lineHeight: 1.15,
                  marginTop: 4,
                }}
              >
                {formatInr(outstandingAmount)}
              </div>
              <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>
                {pendingOrders.length === 0
                  ? 'No pending balance'
                  : `Across ${pendingOrders.length} pending ${
                      pendingOrders.length === 1 ? 'order' : 'orders'
                    }`}
              </div>
            </div>

            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#fffbeb',
                border: '1px solid #fde68a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Wallet size={20} color="#09090b" strokeWidth={2.1} />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              background: '#f8fafc',
              border: '1px solid #f1f5f9',
              borderRadius: 12,
              marginTop: 18,
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '12px 14px', borderRight: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Package size={13} color="#64748b" />
                <span className="profile-stat-label">Orders</span>
              </div>
              <div className="profile-stat-val">{orders.length}</div>
            </div>

            <div style={{ padding: '12px 14px', borderRight: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Clock size={13} color="#d97706" />
                <span className="profile-stat-label">Pending</span>
              </div>
              <div className="profile-stat-val">{pendingOrders.length}</div>
            </div>

            <div style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Check size={13} color="#15803d" />
                <span className="profile-stat-label">Done</span>
              </div>
              <div className="profile-stat-val">{completedCount}</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              marginTop: 18,
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: outstandingAmount === 0 ? '#15803d' : '#64748b',
              }}
            >
              {outstandingAmount === 0
                ? 'All orders settled'
                : 'View details in order history'}
            </span>

            <Link
              to="/orders"
              className="btn-primary-yellow"
              style={{ padding: '9px 16px', fontSize: 13 }}
            >
              <span>View My Orders</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function EditableRow({
  icon: Icon,
  label,
  value,
  isEditing,
  onChange,
  type = 'text',
  last = false,
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '13px 0',
        borderBottom: last ? 'none' : '1px solid #f1f5f9',
        flexWrap: 'wrap',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          minWidth: 160,
          color: '#64748b',
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        <Icon size={16} color="#64748b" strokeWidth={2} />
        <span>{label}</span>
      </div>

      <div style={{ flex: 1, minWidth: 200, textAlign: 'right' }}>
        {isEditing ? (
          <input
            type={type}
            className="profile-edit-input"
            style={{ marginTop: 0 }}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required
          />
        ) : (
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: '#09090b',
              wordBreak: 'break-word',
            }}
          >
            {value}
          </div>
        )}
      </div>
    </div>
  );
}
