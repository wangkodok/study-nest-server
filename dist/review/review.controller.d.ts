import { ReviewService } from './review.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    findAllReviews(): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }[]>;
    findReviews(bookId: number): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }[]>;
    create(createReviewDto: CreateReviewDto): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }>;
    update(reviewId: number, updateReviewDto: UpdateReviewDto): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }>;
    remove(reviewId: number): Promise<void>;
}
