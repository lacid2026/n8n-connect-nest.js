import { Module } from '@nestjs/common';
import { CommonModule } from './common/common.module';
import { ForwardingModule } from './forwarding/forwarding.module';
import { SharedModule } from './shared/shared.module';

@Module({
    imports: [SharedModule, CommonModule, ForwardingModule],
})
export class AppModule { }
