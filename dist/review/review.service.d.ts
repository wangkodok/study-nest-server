import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
export declare class ReviewService {
    private prisma;
    constructor(prisma: PrismaService);
    createReview(createReviewDto: CreateReviewDto): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }>;
    findAllReviews(): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }[]>;
    findBookReviews(bookId: number): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }[]>;
    updateReview(reviewId: number, updateReviewDto: UpdateReviewDto): Promise<{
        id: number;
        author: string;
        createdAt: Date;
        content: string;
        bookId: number;
    }>;
    removeReview(reviewId: number): Promise<void>;
}
