import { CommonService } from './common.service';
import { SearchCommonDto } from './dto/search-common.dto';
export declare class CommonController {
    private readonly commonService;
    constructor(commonService: CommonService);
    findAll(searchDto: SearchCommonDto): {
        totalCount: number;
        items: {
            codeGroup: string;
            code: string;
            codeName: string;
            description: string;
            useYn: string;
            sortOrder: number;
        }[];
    };
    findByCodeGroup(codeGroup: string): {
        codeGroup: string;
        totalCount: number;
        items: {
            codeGroup: string;
            code: string;
            codeName: string;
            description: string;
            useYn: string;
            sortOrder: number;
        }[];
    };
}
