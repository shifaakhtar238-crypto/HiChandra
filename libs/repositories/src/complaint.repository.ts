import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Complaint } from '@hichandra/entities';
import { Repository } from 'typeorm';

@Injectable()
export class ComplaintRepository {
    constructor(
        @InjectRepository(Complaint)
        private readonly repo: Repository<Complaint>,
    ) { }

    async createComplaint(
        data: Partial<Complaint>,
    ): Promise<Complaint> {
        const complaint = this.repo.create(data);

        return this.repo.save(complaint);
    }

    async saveComplaint(
        complaint: Complaint,
    ): Promise<Complaint> {
        return this.repo.save(complaint);
    }

}