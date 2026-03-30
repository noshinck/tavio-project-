'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { CreditCard, ExternalLink, XCircle, Plus, CheckCircle, Clock } from 'lucide-react';

export default function CardsPage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deactivating, setDeactivating] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: cardsData } = await supabase
      .from('cards')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    setCards(cardsData || []);
    setLoading(false);
  };

  const handleDeactivate = async (cardId) => {
    if (!confirm('Are you sure you want to deactivate this card? People will no longer be able to view your profile when they tap it.')) {
      return;
    }

    setDeactivating(cardId);

    try {
      await supabase
        .from('cards')
        .update({ status: 'deactivated' })
        .eq('id', cardId);

      setCards(cards.map(c => c.id === cardId ? { ...c, status: 'deactivated' } : c));
    } catch (error) {
      console.error('Deactivation error:', error);
      alert('Failed to deactivate card');
    } finally {
      setDeactivating(null);
    }
  };

  const handleReactivate = async (cardId) => {
    try {
      await supabase
        .from('cards')
        .update({ status: 'active' })
        .eq('id', cardId);

      setCards(cards.map(c => c.id === cardId ? { ...c, status: 'active' } : c));
    } catch (error) {
      console.error('Reactivation error:', error);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full font-body text-xs">
            <CheckCircle size={12} />
            Active
          </span>
        );
      case 'deactivated':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full font-body text-xs">
            <XCircle size={12} />
            Deactivated
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-body text-xs">
            <Clock size={12} />
            Unclaimed
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-ink">My Cards</h1>
          <p className="font-body-light text-slate mt-1">Manage your Tavio NFC cards</p>
        </div>
      </div>

      {/* Cards List */}
      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow mb-8">
        {cards.length === 0 ? (
          <div className="p-12 text-center">
            <CreditCard size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-display text-lg text-ink mb-2">No cards yet</h3>
            <p className="font-body-light text-slate mb-6">
              Get your first Tavio NFC card to start networking smarter
            </p>
            <Link
              href="/shop"
              className="bg-tavio-green text-white font-display px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:bg-tavio-green-light transition-colors"
            >
              <Plus size={18} />
              Order a card
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(0,0,0,0.09)]">
            {cards.map((card) => (
              <div key={card.id} className="p-6">
                <div className="flex items-start gap-4">
                  {/* Card Visual */}
                  <div className="w-20 h-12 bg-tavio-green rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xs text-white">TAVIO.</span>
                  </div>

                  {/* Card Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <p className="font-display text-lg text-ink">{card.card_uid}</p>
                      {getStatusBadge(card.status)}
                    </div>
                    <p className="font-body-light text-sm text-slate">
                      Claimed on {formatDate(card.claimed_at)}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {card.status === 'active' && (
                      <>
                        <Link
                          href={`/c/${card.card_uid}`}
                          target="_blank"
                          className="p-2 text-tavio-green hover:bg-tavio-green-pale rounded-lg transition-colors"
                          title="View profile"
                        >
                          <ExternalLink size={18} />
                        </Link>
                        <button
                          onClick={() => handleDeactivate(card.id)}
                          disabled={deactivating === card.id}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Deactivate card"
                        >
                          <XCircle size={18} />
                        </button>
                      </>
                    )}
                    {card.status === 'deactivated' && (
                      <button
                        onClick={() => handleReactivate(card.id)}
                        className="font-body text-sm text-tavio-green hover:underline"
                      >
                        Reactivate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order New Card CTA */}
      <div className="bg-tavio-green-pale p-6 rounded-lg border border-tavio-green/20">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1">
            <h3 className="font-display text-lg text-ink mb-1">Need another card?</h3>
            <p className="font-body-light text-slate">
              Get additional cards for different contexts or as backups
            </p>
          </div>
          <Link
            href="/shop"
            className="bg-tavio-green text-white font-display px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-tavio-green-light transition-colors whitespace-nowrap"
          >
            <Plus size={18} />
            Order a new card
          </Link>
        </div>
      </div>
    </div>
  );
}
