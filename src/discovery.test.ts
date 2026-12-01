import {describe,expect,it} from 'vitest';
import QRCode from 'qrcode';
import {artifacts} from './data/artifacts';
import {BASE_URL_KEY,FOUND_KEY,discoveryUrl,normalizePublicBase,readFound,recordDiscovery} from './discovery';

class MemoryStorage {
  private values=new Map<string,string>();
  getItem(key:string){return this.values.get(key)??null}
  setItem(key:string,value:string){this.values.set(key,value)}
}

describe('Merlin Hidden World QR discovery',()=>{
  const ids=artifacts.map(a=>a.id);
  it('creates a unique scannable QR image for every artifact route',async()=>{
    expect(ids).toHaveLength(12);
    const urls=ids.map(id=>discoveryUrl('https://example.com/merlin/',id,ids)!);
    expect(new Set(urls).size).toBe(12);
    for(let i=0;i<ids.length;i++){
      const url=new URL(urls[i]);
      expect(url.origin).toBe('https://example.com');
      expect(url.pathname).toBe('/merlin/');
      expect(url.searchParams.get('discover')).toBe(ids[i]);
      expect(await QRCode.toDataURL(urls[i],{errorCorrectionLevel:'Q',margin:2})).toMatch(/^data:image\/png;base64,/);
    }
  });
  it('normalizes a configured deployment base and rejects invalid or credentialed URLs',()=>{
    expect(normalizePublicBase(' https://example.com/resort/?old=1#top ')).toBe('https://example.com/resort/');
    expect(normalizePublicBase('')).toBeNull();
    expect(normalizePublicBase('example.com')).toBeNull();
    expect(normalizePublicBase('ftp://example.com')).toBeNull();
    expect(normalizePublicBase('https://guest:secret@example.com')).toBeNull();
    expect(discoveryUrl('https://example.com', 'not-an-artifact', ids)).toBeNull();
  });
  it('maps a distinct project image to every collectible',()=>{expect(artifacts).toHaveLength(12);expect(artifacts.every(a=>a.image?.startsWith('/artifacts/'))).toBe(true);expect(new Set(artifacts.map(a=>a.image)).size).toBe(12)});
  it('stores a discovery once and ignores repeat scans',()=>{
    const storage=new MemoryStorage();
    expect(recordDiscovery(storage,ids[0],ids)).toEqual({added:true,found:[ids[0]]});
    expect(recordDiscovery(storage,ids[0],ids)).toEqual({added:false,found:[ids[0]]});
    expect(recordDiscovery(storage,'unknown',ids)).toEqual({added:false,found:[ids[0]]});
    expect(storage.getItem(FOUND_KEY)).toBe(JSON.stringify([ids[0]]));
  });
  it('restores unique valid artifact IDs from local storage and drops corrupt entries',()=>{
    const storage=new MemoryStorage();
    storage.setItem(FOUND_KEY,JSON.stringify([ids[0],ids[0],'unknown',4]));
    expect(readFound(storage,ids)).toEqual([ids[0]]);
    storage.setItem(FOUND_KEY,'not json');
    expect(readFound(storage,ids)).toEqual([]);
  });
  it('keeps collection and public URL settings in distinct storage keys',()=>{
    expect(FOUND_KEY).not.toBe(BASE_URL_KEY);
  });
});
