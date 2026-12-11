import { describe, expect, test } from 'vitest';
import { render } from '@testing-library/react';
import reducer, { addReview, deleteReview, setReviews } from '../store/slices/reviewSlice';
import ReviewStar from '../components/ReviewStar';
import { Review } from '../types/reviewType';

const review = (id: string): Review => ({
  _id: id,
  bookId: 'b1',
  userId: { email: 'a@b.se', username: 'a' },
  reviewText: 'Great',
  rating: 4,
  createdAt: '2025-01-01',
});

describe('reviewSlice', () => {
  test('setReviews replaces the list', () => {
    const state = reducer(undefined, setReviews([review('1'), review('2')]));
    expect(state.reviews).toHaveLength(2);
  });

  test('addReview appends a review', () => {
    const state = reducer(undefined, addReview(review('1')));
    expect(state.reviews[0]._id).toBe('1');
  });

  test('deleteReview removes by id', () => {
    const start = reducer(undefined, setReviews([review('1'), review('2')]));
    const state = reducer(start, deleteReview('1'));
    expect(state.reviews.map((r) => r._id)).toEqual(['2']);
  });
});

describe('ReviewStar', () => {
  test('renders as many filled stars as the rating', () => {
    const { container } = render(<ReviewStar star={3} />);
    expect(container.querySelectorAll('.text-yellow-500')).toHaveLength(3);
    expect(container.querySelectorAll('.text-gray-300')).toHaveLength(2);
  });
});
