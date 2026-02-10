import { SearchCommonDto } from './dto/search-common.dto';
export declare class CommonService {
    private readonly mockCodes;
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
