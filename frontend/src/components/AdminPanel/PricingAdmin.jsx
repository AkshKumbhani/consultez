// PricingAdmin.jsx - Admin UI for managing pricing plans
import React, { useState, useEffect } from 'react';
import './PricingAdmin.css';

// Default pricing plans (same as public fallback)
const defaultPricing = [
  {
    title: 'Personal Plan',
    subTitle: 'Customized anything in anytime',
    buttonText: '$2500/ Month',
    active: false,
    features: [
      'Unlimited features',
      'Multi language content',
      '30 Days free trial features',
      'Data backup and recovery',
      'Updates via dashboard & slack',
      'Synced to cloud database'
    ]
  },
  {
    title: 'Premium Plan',
    subTitle: 'Customized anything in anytime',
    buttonText: 'choose pricing plan',
    active: true,
    tag: 'recommend',
    features: [
      'Unlimited features',
      'Multi language content',
      '30 Days free trial features',
      'Data backup and recovery',
      'Updates via dashboard & slack',
      'Synced to cloud database'
    ]
  },
  {
    title: 'Standard Plan',
    subTitle: 'Customized anything in anytime',
    buttonText: '$3500/ Month',
    active: false,
    features: [
      'Unlimited features',
      'Multi language content',
      '30 Days free trial features',
      'Data backup and recovery',
      'Updates via dashboard & slack',
      'Synced to cloud database'
    ]
  }
];

const PricingAdmin = () => {
  const [plans, setPlans] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState({ title: '', subTitle: '', buttonText: '', active: false, features: [] });

  // Load from localStorage or seed defaults
  useEffect(() => {
    const stored = localStorage.getItem('consultez_pricing');
    if (stored) {
      setPlans(JSON.parse(stored));
    } else {
      localStorage.setItem('consultez_pricing', JSON.stringify(defaultPricing));
      setPlans(defaultPricing);
    }
  }, []);

  const startEdit = (index) => {
    const p = plans[index];
    setEditingIndex(index);
    setForm({ ...p, features: [...p.features] });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFeatureChange = (idx, val) => {
    setForm((prev) => {
      const newFeatures = [...prev.features];
      newFeatures[idx] = val;
      return { ...prev, features: newFeatures };
    });
  };

  const addFeature = () => {
    setForm((prev) => ({ ...prev, features: [...prev.features, ''] }));
  };

  const savePlan = (e) => {
    e.preventDefault();
    const newPlans = [...plans];
    if (editingIndex !== null) {
      newPlans[editingIndex] = form;
    } else {
      newPlans.push(form);
    }
    // ensure only one active plan
    const activeCount = newPlans.filter(p => p.active).length;
    if (activeCount > 1) {
      // deactivate others if more than one active
      newPlans.forEach((p, i) => {
        if (i !== editingIndex) p.active = false;
      });
    }
    setPlans(newPlans);
    localStorage.setItem('consultez_pricing', JSON.stringify(newPlans));
    setEditingIndex(null);
    setForm({ title: '', subTitle: '', buttonText: '', active: false, features: [] });
  };

  const deletePlan = (index) => {
    const newPlans = plans.filter((_, i) => i !== index);
    setPlans(newPlans);
    localStorage.setItem('consultez_pricing', JSON.stringify(newPlans));
    if (editingIndex === index) {
      setEditingIndex(null);
      setForm({ title: '', subTitle: '', buttonText: '', active: false, features: [] });
    }
  };

  return (
    <div className="pricing-admin-wrapper glassmorphic">
      <h2 className="admin-section-title">Pricing Management</h2>
      {/* List of plans */}
      <div className="plan-list">
        {plans.map((plan, idx) => (
          <div key={idx} className="plan-card glassmorphic">
            <h4>{plan.title}</h4>
            <p>{plan.subTitle}</p>
            <p className="price-tag">{plan.buttonText}</p>
            <p className={`status ${plan.active ? 'active-status' : 'inactive-status'}`}>{plan.active ? 'Active' : 'Inactive'}</p>
            <button className="edit-btn" onClick={() => startEdit(idx)}>
              Edit
            </button>
            <button className="delete-btn" onClick={() => deletePlan(idx)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Form for add / edit */}
      <form className="plan-form" onSubmit={savePlan}>
        <h3>{editingIndex !== null ? 'Edit Plan' : 'Add New Plan'}</h3>
        <div className="form-group">
          <label>Title</label>
          <input type="text" name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Subtitle</label>
          <input type="text" name="subTitle" value={form.subTitle} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Button Text</label>
          <input type="text" name="buttonText" value={form.buttonText} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} /> Active
          </label>
        </div>
        <div className="form-group features-group">
          <label>Features</label>
          {form.features.map((feat, i) => (
            <input key={i} type="text" value={feat} onChange={(e) => handleFeatureChange(i, e.target.value)} />
          ))}
          <button type="button" className="add-feature-btn" onClick={addFeature}>Add Feature</button>
        </div>
        <button type="submit" className="save-btn">{editingIndex !== null ? 'Save Changes' : 'Add Plan'}</button>
        {editingIndex !== null && (
          <button type="button" className="cancel-edit-btn" onClick={() => { setEditingIndex(null); setForm({ title: '', subTitle: '', buttonText: '', active: false, features: [] }); }}>Cancel</button>
        )}
      </form>
    </div>
  );
};

export default PricingAdmin;
