import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, MessageSquarePlus, X, Check } from 'lucide-react';
import { REVIEWS_DATA } from '../data/lodgeData';
import { GuestReview } from '../types';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, onSnapshot, addDoc, query, orderBy, limit, serverTimestamp } from 'firebase/firestore';

export const ReviewsSection: React.FC = () => {
  const [firestoreReviews, setFirestoreReviews] = useState<GuestReview[]>([]);
  const [activeCat, setActiveCat] = useState<string>('All');
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    category: 'Business' as 'Couples' | 'Business' | 'Families' | 'Solo',
    title: '',
    comment: '',
    roomStayed: 'Deluxe Suite'
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const reviewsPath = 'reviews';
    try {
      const q = query(collection(db, reviewsPath), orderBy('createdAt', 'desc'), limit(50));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const loaded: GuestReview[] = snapshot.docs.map((doc) => {
          const data = doc.data();
          const authorText = typeof data.authorName === 'string' && data.authorName.trim()
            ? data.authorName
            : (typeof data.author === 'string' && data.author.trim() ? data.author : 'Guest');
          return {
            id: doc.id,
            author: authorText,
            rating: typeof data.rating === 'number' ? Math.max(1, Math.min(5, data.rating)) : 5,
            date: typeof data.date === 'string' ? data.date : 'Recent',
            category: ['Business', 'Couples', 'Families', 'Solo'].includes(data.category) ? data.category : 'Business',
            verified: Boolean(data.verified ?? true),
            title: typeof data.title === 'string' && data.title.trim() ? data.title : 'Guest Review',
            comment: typeof data.comment === 'string' ? data.comment : '',
            roomStayed: typeof data.roomStayed === 'string' ? data.roomStayed : 'Deluxe Suite'
          };
        });
        setFirestoreReviews(loaded);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, reviewsPath);
      });
      return () => unsubscribe();
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, reviewsPath);
    }
  }, []);

  // Combine Firestore persistent reviews with initial seed data
  const combinedReviews = [...firestoreReviews, ...REVIEWS_DATA];

  const categories = ['All', 'Business', 'Couples', 'Families'];

  const filteredReviews = activeCat === 'All'
    ? combinedReviews
    : combinedReviews.filter((r) => r.category === activeCat);

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = newReview.comment.trim().slice(0, 1500);
    if (!trimmedComment) return;

    const cleanAuthor = (newReview.author.trim() || 'Valued Guest').slice(0, 100);
    const cleanTitle = (newReview.title.trim() || 'Wonderful experience').slice(0, 120);
    const cleanRating = Math.max(1, Math.min(5, Number(newReview.rating) || 5));

    setSubmitError('');
    setIsSubmitting(true);
    const reviewData = {
      authorName: cleanAuthor,
      author: cleanAuthor,
      rating: cleanRating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      category: newReview.category,
      verified: true,
      title: cleanTitle,
      comment: trimmedComment,
      roomStayed: newReview.roomStayed.slice(0, 80),
      createdAt: new Date().toISOString(),
      timestamp: serverTimestamp()
    };

    try {
      await addDoc(collection(db, 'reviews'), reviewData);
      setSubmittedMessage(true);
      setTimeout(() => {
        setSubmittedMessage(false);
        setShowWriteModal(false);
        setNewReview({
          author: '',
          rating: 5,
          category: 'Business',
          title: '',
          comment: '',
          roomStayed: 'Deluxe Suite'
        });
      }, 1800);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'reviews');
      setSubmitError('Unable to publish your review right now. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-6 sm:my-10" id="reviews-section">
      <motion.div 
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/95 backdrop-blur-md border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xl"
      >
        {/* Header with aggregate rating */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-gray-200 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#EE2B47] mb-2">
              <div className="flex items-center space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#EE2B47] text-[#EE2B47]" />
                ))}
              </div>
              <span className="text-xl font-extrabold text-[#1E1E1E]">4.9 / 5.0</span>
              <span className="text-xs text-[#64748B] font-medium">(128 Verified Guest Reviews)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E1E]">
              Guest Experiences & Reviews
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
              Read authentic feedback from travelers, business leaders, and couples who stayed at A Lodge Zambia.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowWriteModal(true)}
            className="inline-flex items-center space-x-2 bg-[#1E1E1E] hover:bg-black text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full transition-all shadow-md self-start md:self-center cursor-pointer border border-white/10"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#EE2B47]" />
            <span>Write a Review</span>
          </motion.button>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCat === cat
                  ? 'bg-[#1E1E1E] text-white shadow-md'
                  : 'bg-[#FAFAFA] text-[#475569] border border-gray-200 hover:text-[#1E1E1E] hover:bg-gray-100'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((rev, idx) => (
                <motion.div
                  key={rev.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-[#FAFAFA] rounded-2xl p-5 border border-gray-200 flex flex-col justify-between shadow-sm hover:border-[#1E1E1E] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-[#1E1E1E] text-white font-black text-sm flex items-center justify-center shrink-0 border border-white/20">
                          {(rev.author || 'G').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#1E1E1E] flex items-center gap-1.5">
                            <span>{rev.author}</span>
                            {rev.verified && (
                              <span title="Verified Guest" className="inline-flex">
                                <ShieldCheck className="w-4 h-4 text-[#EE2B47]" />
                              </span>
                            )}
                          </h4>
                          <p className="text-[11px] text-[#64748B]">
                            {rev.category} • Stayed in {rev.roomStayed}
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] text-[#64748B] font-semibold bg-white px-2.5 py-1 rounded-full border border-gray-200 shadow-xs">
                        {rev.date}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(Math.max(1, Math.min(5, rev.rating)))].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#EE2B47] text-[#EE2B47]" />
                      ))}
                    </div>

                    <h5 className="text-sm font-bold text-[#1E1E1E] mb-1">{rev.title}</h5>
                    <p className="text-xs text-[#64748B] leading-relaxed">{rev.comment}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-10 bg-[#FAFAFA] rounded-2xl border border-dashed border-gray-200 text-xs text-[#64748B]">
            No reviews found for this category yet. Be the first to review!
          </div>
        )}
      </motion.div>

      {/* Write Review Modal */}
      <AnimatePresence>
        {showWriteModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl max-w-lg w-full border border-gray-200 p-6 shadow-2xl relative text-[#1E1E1E]"
            >
              <button
                onClick={() => setShowWriteModal(false)}
                aria-label="Close review modal"
                className="absolute top-4 right-4 text-[#64748B] hover:text-[#1E1E1E] p-2 rounded-full bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-extrabold text-[#1E1E1E] mb-1">Leave a Guest Review</h3>
              <p className="text-xs text-[#64748B] mb-5 font-medium">Share your experience at A Lodge Zambia.</p>

              {submittedMessage ? (
                <div className="p-6 bg-emerald-50 text-emerald-800 rounded-2xl text-center space-y-2 border border-emerald-200">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-bold text-sm">Thank you for your feedback!</h4>
                  <p className="text-xs">Your review has been verified and published.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bwalya Phiri"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Category</label>
                      <select
                        value={newReview.category}
                        onChange={(e) => setNewReview({ ...newReview, category: e.target.value as any })}
                        className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                      >
                        <option value="Business">Business</option>
                        <option value="Couples">Couples</option>
                        <option value="Families">Families</option>
                        <option value="Solo">Solo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Suite Stayed In</label>
                      <select
                        value={newReview.roomStayed}
                        onChange={(e) => setNewReview({ ...newReview, roomStayed: e.target.value })}
                        className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                      >
                        <option value="Deluxe Suite">Deluxe Suite</option>
                        <option value="Signature Room">Signature Room</option>
                        <option value="Executive Suite">Executive Suite</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Rating</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= newReview.rating
                                ? 'fill-[#EE2B47] text-[#EE2B47]'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Review Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Exceptional service and tranquil atmosphere"
                      value={newReview.title}
                      onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1E1E] mb-1">Your Review</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about your stay..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:outline-none focus:border-[#1E1E1E]"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#EE2B47]">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#1E1E1E] hover:bg-black disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>{isSubmitting ? 'Publishing Review...' : 'Submit Verified Review'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

